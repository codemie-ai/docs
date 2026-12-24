# What happens when a workflow agent needs to sign in to an MCP server?

When an agent in a workflow uses an OAuth2 MCP server and the user has not signed in yet, the execution stops with the `AUTHENTICATION_REQUIRED` status instead of failing. The agent can be at any position in the run, including inside a sub-workflow.

The execution page shows an **MCP sign-in required** panel that lists the MCP servers the run is waiting on. After the sign-in is completed for every listed server, the same execution continues from the agent that stopped. The run does not need to be restarted, and agents that already finished are not run again.

## Sources

- [MCP Sign-In During Execution](https://codemie-ai.github.io/docs/user-guide/workflows/workflows-overview#mcp-sign-in-during-execution)
