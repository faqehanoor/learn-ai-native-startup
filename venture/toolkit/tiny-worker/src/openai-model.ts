// An OpenAI-compatible model adapter: the /chat/completions shape used by OpenRouter,
// Groq, Workers AI, Gemini's OpenAI endpoint and others. It translates our internal
// request into that shape, and the reply back into the Reply the loop already understands.
// The Anthropic adapter in model.ts stays unchanged: this is a second model, not a replacement.

import type { Model } from "./model.js";
import type { ContentBlock, Message, Reply, ToolSchema } from "./types.js";
import { providerHttpError } from "./http-error.js";

type OpenAiToolCall = {
  id: string;
  type: "function";
  function: { name: string; arguments: string };
};

export type OpenAiMessage =
  | { role: "system" | "user"; content: string }
  | { role: "assistant"; content: string | null; tool_calls?: OpenAiToolCall[] }
  | { role: "tool"; tool_call_id: string; content: string };

type OpenAiTool = {
  type: "function";
  function: { name: string; description: string; parameters: Record<string, unknown> };
};

export type OpenAiReplyBody = {
  choices: Array<{
    finish_reason: string | null;
    message: { content: string | null; tool_calls?: OpenAiToolCall[] };
  }>;
  usage?: { prompt_tokens: number; completion_tokens: number };
};

// Our conversation -> the OpenAI message list. The system prompt goes first, an assistant
// turn carries its text and its tool calls, and each tool result is its own "tool" message.
export function toOpenAiMessages(system: string, messages: Message[]): OpenAiMessage[] {
  const translated: OpenAiMessage[] = [{ role: "system", content: system }];

  for (const message of messages) {
    if (message.role === "assistant") {
      let text = "";
      const toolCalls: OpenAiToolCall[] = [];
      for (const block of message.content) {
        if (block.type === "text") {
          text = text ? `${text}\n${block.text}` : block.text;
        } else {
          toolCalls.push({
            id: block.id,
            type: "function",
            function: { name: block.name, arguments: JSON.stringify(block.input) },
          });
        }
      }
      translated.push(
        toolCalls.length > 0
          ? { role: "assistant", content: text.length > 0 ? text : null, tool_calls: toolCalls }
          : { role: "assistant", content: text.length > 0 ? text : null },
      );
    } else if (typeof message.content === "string") {
      translated.push({ role: "user", content: message.content });
    } else {
      // OpenAI wants one "tool" message per result, right after the assistant turn.
      for (const result of message.content) {
        translated.push({ role: "tool", tool_call_id: result.tool_use_id, content: result.content });
      }
    }
  }

  return translated;
}

// Our tool schemas -> OpenAI function definitions. The JSON Schema we already send is
// exactly what OpenAI calls "parameters", so the tool keeps its typed input.
export function toOpenAiTools(tools: ToolSchema[]): OpenAiTool[] {
  return tools.map((tool) => ({
    type: "function",
    function: { name: tool.name, description: tool.description, parameters: tool.input_schema },
  }));
}

function parseArguments(call: OpenAiToolCall): unknown {
  try {
    return JSON.parse(call.function.arguments || "{}");
  } catch {
    throw new Error(`The model sent arguments that are not JSON for tool "${call.function.name}".`);
  }
}

// A token count must be a real number before it can drive the dollar cap: a missing,
// negative or non-numeric count would otherwise become NaN and silently defeat the cap.
function tokenCount(value: unknown, field: string): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    throw new Error(
      `The model reply's usage.${field} is missing or invalid (expected a finite, non-negative number); the cost cap cannot be trusted.`,
    );
  }
  return value;
}

// The OpenAI reply -> our Reply. Stop reasons are mapped so the loop's logic is unchanged:
// "tool_calls" becomes "tool_use" and "stop" becomes "end_turn"; any other reason is kept.
export function fromOpenAiReply(body: OpenAiReplyBody): Reply {
  const choice = body.choices[0];
  if (!choice) throw new Error("The model returned no choices.");
  if (!choice.message) {
    throw new Error("The model's choice had no message; this response format is not supported.");
  }
  // Without usage the dollar cap cannot be trusted, so refuse the reply rather than count it as free.
  if (!body.usage) {
    throw new Error("The model reply had no usage (tokens); the cost cap cannot be trusted without it.");
  }
  const inputTokens = tokenCount(body.usage.prompt_tokens, "prompt_tokens");
  const outputTokens = tokenCount(body.usage.completion_tokens, "completion_tokens");

  const content: ContentBlock[] = [];
  if (choice.message.content !== null && choice.message.content !== undefined) {
    if (typeof choice.message.content !== "string") {
      throw new Error("The model's message content is not text; this response format is not supported.");
    }
    if (choice.message.content.length > 0) {
      content.push({ type: "text", text: choice.message.content });
    }
  }
  for (const call of choice.message.tool_calls ?? []) {
    // The id is how the tool result is matched back to its call, so a call without one is refused.
    if (typeof call.id !== "string" || call.id.length === 0) {
      throw new Error("The model sent a tool call without an id; its result could not be matched.");
    }
    if (!call.function || typeof call.function.name !== "string") {
      throw new Error("The model sent a tool call without a function name.");
    }
    content.push({ type: "tool_use", id: call.id, name: call.function.name, input: parseArguments(call) });
  }

  const stopReason =
    choice.finish_reason === "tool_calls"
      ? "tool_use"
      : choice.finish_reason === "stop"
        ? "end_turn"
        : (choice.finish_reason ?? "end_turn");

  return {
    stop_reason: stopReason,
    content,
    usage: { input_tokens: inputTokens, output_tokens: outputTokens },
  };
}

// A model is still just a function: request in, one reply out. This one speaks the
// OpenAI chat-completions API, so any approved provider with that shape can be used.
export function openaiCompatibleModel(opts: {
  apiKey: string;
  model: string;
  baseUrl: string;
  maxTokens?: number;
  // Optional provider slugs to avoid (OpenRouter's provider.ignore).
  ignoreProviders?: string[];
}): Model {
  const baseUrl = opts.baseUrl.trim().replace(/\/+$/, "");
  // The URL is parsed, not just pattern-matched: a half-typed value should fail here
  // with a clear message, not as a confusing fetch error later.
  let parsedBaseUrl: URL;
  try {
    parsedBaseUrl = new URL(baseUrl);
  } catch {
    throw new Error(
      "The OpenAI-compatible base URL is not a valid URL (for example https://openrouter.ai/api/v1).",
    );
  }
  // HTTPS only: the key travels in the Authorization header on every call.
  if (parsedBaseUrl.protocol !== "https:") {
    throw new Error(
      "The OpenAI-compatible base URL must start with https:// so the key is never sent in clear text.",
    );
  }
  // The endpoint is appended below, so a base URL that already includes it would call it twice.
  if (baseUrl.endsWith("/chat/completions")) {
    throw new Error(
      "The OpenAI-compatible base URL must not end in /chat/completions; give the API root (for example https://openrouter.ai/api/v1) and the endpoint is appended once.",
    );
  }

  return async ({ system, messages, tools }) => {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${opts.apiKey}`,
      },
      body: JSON.stringify({
        model: opts.model,
        max_tokens: opts.maxTokens ?? 1024,
        messages: toOpenAiMessages(system, messages),
        tools: toOpenAiTools(tools),
        tool_choice: "auto",
        // Only sent when asked for: providers to avoid, e.g. one that keeps returning 429.
        ...(opts.ignoreProviders && opts.ignoreProviders.length > 0
          ? { provider: { ignore: opts.ignoreProviders } }
          : {}),
      }),
    });
    if (!response.ok) {
      // The body is never included: it can echo headers or keys. The status is enough to act on.
      throw providerHttpError("OpenAI-compatible", response);
    }

    return fromOpenAiReply((await response.json()) as OpenAiReplyBody);
  };
}
