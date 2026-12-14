# Can I filter workflows by MCP server?

Yes. The **All Workflows** and **My Workflows** lists have an **MCP Servers** filter available to all users. It is a searchable multi-select; a workflow is shown when an assistant node or a tool node in its configuration has any of the selected servers attached and enabled. The filter is also pre-selected when the Workflows count is clicked on the **MCPs management** page.

If an MCP server is not found while searching in the filter dropdown, the dropdown shows `No results found` and the list stays unchanged. If the page is opened from an address with the `mcp_config_ids` parameter and the MCP server was deleted or does not exist, the message "This MCP server could not be found." is displayed instead of the generic empty list. The same filter is available in the API as the `mcp_config_ids` key of the `filters` parameter of `GET /v1/workflows`.

## Sources

- [Workflows Overview](https://docs.codemie.ai/user-guide/workflows/workflows-overview)
- [MCP Management](https://docs.codemie.ai/user-guide/tools_integrations/tools/mcp/mcp-management)
