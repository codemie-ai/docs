# Can I delete an MCP server that is in use?

No. An MCP server cannot be deleted while any Assistant, Skill, or Workflow has it attached and enabled, custom copies included. The deletion is refused and a notification states how many assets of each type depend on the server, for example `Cannot delete: used by 3 assistants, 1 skills, 1 workflows`. Disabled entries do not block the deletion: they are removed from other assets, and disabled custom copies only lose their link to the catalog.

Use the badges in the **Assignments** column of **MCPs management** to find the assets that use the server, and update them first.

## Sources

- [MCP Management](https://docs.codemie.ai/user-guide/tools_integrations/tools/mcp/mcp-management#delete-an-mcp-server)
