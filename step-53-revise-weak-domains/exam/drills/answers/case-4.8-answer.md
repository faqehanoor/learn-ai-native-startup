# Sealed answer: case drill 4.8

**Objective 4.8: The Product as an MCP Connector** · **Domain 4: Building Universal AI Applications**

## The flaw

`place_supplier_order` is annotated as `readOnlyHint: true` and `destructiveHint: false`, but it sends a binding purchase order to a supplier. The annotations are dishonest. A chat client uses these hints to decide how much care to take with a tool, so it may treat an irreversible outside action as a harmless read and call it without confirming with the user.

## Why it matters

Annotations are hints the client trusts about whether a tool changes anything and whether it can be undone. Marking a binding order as read-only and not destructive invites the host to run it without a confirmation step, so a roastery's staff member could place a real supplier order by accident from a vague request. The server's role check and auth do not fix this: the client never sees them when deciding whether to ask for confirmation. Honest annotations are part of designing tools for the model, alongside a clear name, a description that says when to use the tool, a tight schema and errors that say what to do next.

## The fix

1. Do not switch ordering on for the pilot until the annotations are fixed. Mark `place_supplier_order` `readOnlyHint: false` and `destructiveHint: true`; its description should also make clear that it sends a binding order.
2. Check every tool's annotations against what the tool actually does (reads are read-only; anything that changes a customer record, spends money or cannot be undone is not).
3. Because annotations are only hints and the client may ignore or misread them, keep authority checked in code and require an approval or explicit confirmation on the server for a binding order; re-check the role when it runs.
4. Add a check in the connector's tests that compares each tool's annotations with its declared behaviour, and keep a tool-selection eval so the right tool is picked for a given request.
5. Only then enable ordering for the three pilot roasteries.

## The harmless detail

The barista's refusal on `quote_roast` looks like a tool failing. It is the role contract working: baristas are not allowed to see cost prices, the check runs in code on the server, and the error says what to do next. That is the design for errors, not the flaw.

## Key concepts it rests on

- [Step 21: Your Product as an MCP Connector](../../../../step-21-your-product-as-an-mcp-connector/README.md#key-concepts) — **Annotations** ("Hints such as read-only or destructive that tell the client how careful to be"), **Tool description**, **Tool-selection eval**, **Stateless server**, **OAuth for MCP**. Its build section requires correct `readOnlyHint` and `destructiveHint` annotations for each tool.
