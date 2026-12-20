// The one table: every check reads it, in the API, the tools, the MCP server and the Workflow.
const viewer = ["read_books"];
const reviewer = [...viewer, "approve_close"];
const owner = [
    ...reviewer,
    "record_expense",
    "post_entries",
    "start_close",
    "answer_question",
    "invite_member",
    "change_settings",
];
export const ROLE_ACTIONS = { viewer, reviewer, owner };
export function can(role, action) {
    return ROLE_ACTIONS[role].includes(action);
}
