# Can I filter assistants by MCP server?

Yes. The **Project Assistants** list has an **MCP servers** filter when the MCP feature is enabled. It is a searchable multi-select; an assistant is shown when it has any of the selected servers attached and enabled. The filter is also pre-selected when the Assistants count is clicked on the **MCPs management** page.

If an MCP server is not found while searching in the filter dropdown, the dropdown shows `No results found` and the list stays unchanged. If the page is opened from an address with the `mcp_config_ids` parameter and the MCP server was deleted or does not exist, the message "This MCP server could not be found." is displayed instead of the unfiltered list.

## Sources

- [Assistants](https://docs.codemie.ai/user-guide/assistants/#filtering-assistants)
- [MCP Management](https://docs.codemie.ai/user-guide/tools_integrations/tools/mcp/mcp-management)
