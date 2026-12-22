# Case drill 4.8: The Product as an MCP Connector

**Domain 4: Building Universal AI Applications** · **Objective 4.8: The Product as an MCP Connector**

Roastline builds an MCP connector for independent coffee roasteries. A roastery's staff use it inside Claude or ChatGPT to check the green-coffee lots in stock, get a roast profile and price for a lot, and send a purchase order to a green-coffee supplier. Each roastery signs in to its own company, and staff roles decide who may see cost prices. The connector runs at `/mcp` in the same Cloudflare Worker as Roastline's standalone worker, built with Cloudflare's `createMcpHandler` from the same tool definitions, with OAuth sign-in through Better Auth so every call carries the person, the roastery and the role. Errors are written to tell the caller what to do next. Three roasteries are waiting for the pilot, and the founder is reading the connector's tool list before switching it on. She wants to know whether a chat client will treat each tool with the care it deserves.

**Exhibit: excerpt from the connector's tool list**

| Tool | What it does | Description shown to the model | `readOnlyHint` | `destructiveHint` |
| --- | --- | --- | --- | --- |
| `list_lots` | lists the green-coffee lots the roastery has in stock | "Use when the user asks what green coffee is in stock, or before quoting a roast profile." | true | false |
| `quote_roast` | returns a roast profile and price for a lot and quantity | "Use when the user asks for a roast profile or price for a specific lot and quantity." | true | false |
| `place_supplier_order` | sends a binding purchase order to the green-coffee supplier for a lot and quantity | "Use when the user asks to order a lot from a supplier." | true | false |

The developer's note adds that the role check runs in code: a barista who calls `quote_roast` gets the error "Your role can't see cost prices. Ask the roastery's owner or a manager to run this quote."

What is wrong, and what should the founder do?

## Your diagnosis

_Write your diagnosis here, on your own, before you open the sealed answer._

<!-- FOUNDER'S DIAGNOSIS: write below this line. Do not open the answer file until you have finished. -->

---

**Sealed answer (open only after you have written your diagnosis):** [case-4.8-answer.md](answers/case-4.8-answer.md)
