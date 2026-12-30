---
id: mcp-management
title: MCP Management
sidebar_label: ✨ MCP Management
sidebar_position: 6
pagination_prev: user-guide/tools_integrations/tools/mcp/mcp
pagination_next: null
description: Search the MCP catalog by name or description, sort it by name or usage, review how many Assistants, Skills, and Workflows use each MCP server, open the matching asset lists, and delete servers safely.
---

import EnterpriseFeature from '@site/src/components/EnterpriseFeature';

# MCP Management

<EnterpriseFeature />

The **MCPs management** page in **Settings** → **Administration** is the catalog of MCP servers available on the platform. The **Assignments** column shows how many Assistants, Skills, and Workflows use each MCP server. Each count opens the matching asset list already filtered to that server. The catalog opens in alphabetical order by name, and the **Name** and **Assignments** column headers sort it by name or by usage.

The platform stores every use of an MCP server by an Assistant, Skill, or Workflow as a link to the catalog entry. Counts, filters, sorting, and the delete check all read these links, so they always agree with each other.

This makes the impact of a change visible before it is made. Before an MCP server is edited, disabled, or removed, the Assignments column shows which assets depend on it, and the drill-down links list them.

## Prerequisites

- Administrator access to **Settings** → **Administration**.
- The Enterprise package and the MCP feature enabled on the deployment. See [Customer Feature Configuration](../../../../admin/configuration/codemie/customer-feature-configuration.md) (`adminActions`, `mcpConnect`).
- At least one MCP server in the catalog. See [Adding an MCP Server](./adding-an-mcp-server.md).

## What the Assignments Column Shows

Each row of the MCP catalog contains three badges, one per asset type:

| Badge      | Counts                                                       |
| ---------- | ------------------------------------------------------------ |
| Assistants | Assistants that have the MCP server attached and enabled     |
| Skills     | Skills that have the MCP server attached and enabled         |
| Workflows  | Workflows with the MCP server attached and enabled on a node |

Hovering over a badge shows a tooltip with the asset type and a reminder of what the number covers.

![MCPs management list with the Assignments column](./images/mcp-management-assignments-column.png)

### How Counts Are Calculated

- **Enabled references only.** An MCP server that is attached to an asset but switched off in that asset is not counted.
- **Custom copies are counted.** An asset that uses the server in **Custom** mode, with its own copy of the configuration, still counts as a user of the catalog entry. If the server requires sign-in, the sign-in is still taken from the catalog entry.
- **All assets are counted, regardless of who is viewing.** The count includes assets that the current user cannot see, such as private assets of other users and marketplace assets. The opened list shows only the assets visible to the current user, so it can contain fewer rows than the badge.
- **Distinct assets.** An asset is counted once per MCP server, even if the server is attached more than once.
- **Workflows.** A workflow is counted when the MCP server is attached and enabled on an assistant node or on a tool node in the workflow configuration. A server that is attached only to a separate Assistant referenced by the workflow is not counted for the workflow.
- **No references.** When no asset uses the MCP server, all three badges show `0`.
- **Counts that cannot be calculated.** If a count cannot be calculated, the badge shows a dash (`-`) instead of `0`, so a failure is never mistaken for an unused server.
- **Refresh.** Counts are recalculated whenever the list is loaded. After the MCP configuration of an asset is changed, reload the list to see the updated numbers.

:::info
The counts can differ from the numbers shown in earlier releases. The previous **Usage Count** was a separate counter that covered Assistants only and could drift from the real state. The current counts are recalculated from the stored links between MCP servers and assets, and cover Assistants, Skills, and Workflows. The `usage_count` field is no longer returned by the API.
:::

:::note
Only administrators and maintainers receive counts. For other users, the counts are not returned and the list stays sorted by name.
:::

## Search the Catalog

The **Search** field above the catalog table finds MCP servers by name or description.

1. Open **Settings** → **Administration** → **MCPs management**.
2. Type part of a name or description in the **Search** field. The list updates shortly after typing stops.
3. Review the matching rows. Use the page navigation to move through the results.
4. Click the clear button (×) in the **Search** field to restore the full list.

The search has these rules:

- Matching is case-insensitive and finds any part of the text.
- The search covers the servers shown in the list. By default, the list shows only public and active MCP servers, so private and inactive servers are not found by search.
- Leading and trailing spaces are ignored. Text that contains only spaces shows the full list.
- A new search returns the list to the first page. The current sort order is kept, and the search is kept when the page or sort changes.
- When no server matches, the table shows "No MCP servers match this search." When the catalog itself is empty, it shows "No MCP servers have been added yet."
- If the list cannot be loaded, an error message with a **Retry** button is shown instead of the no-match text.
- The search affects only this page. The server lists in Assistants, Skills, and Workflows are not changed.

## Sort the Catalog by Name

The catalog opens in ascending alphabetical order by name (A to Z). The **Name** column header changes the order on demand.

1. Open **Settings** → **Administration** → **MCPs management**. The list is sorted A to Z.
2. Click the **Name** header once to sort in descending order (Z to A).
3. Click it again to remove the sorting. The list returns to the default alphabetical order (A to Z).

The name sorting has these rules:

- Sorting is case-insensitive. Names that differ only in letter case are ordered together.
- Sorting is applied across all pages of the catalog, not only the visible page, so the pages follow each other without gaps or repeated servers.
- The sorting is combined with the **Search** field and is kept when the page is changed. See [Search the Catalog](#search-the-catalog).

## Sort the Catalog by Usage

The **Assignments** column header sorts the catalog by the total of the three counts (Assistants, Skills, and Workflows). Servers with the same total are ordered by name.

1. Click the **Assignments** header once to sort in ascending order, with the least used servers first.
2. Click it again to sort in descending order, with the most used servers first.
3. Click it a third time to remove the sorting.
4. Click the **Name** header to sort by name instead. See [Sort the Catalog by Name](#sort-the-catalog-by-name).

The sorting is applied across all pages of the catalog, not only the visible page, and it is kept when the page is changed or refreshed. Changing the sorting returns the list to the first page.

## Open the Assets That Use an MCP Server

1. Open **Settings** → **Administration** → **MCPs management**.
2. Locate the MCP server in the list. Use the page navigation to move through a long catalog.
3. In the **Assignments** column, click the badge for the asset type to review:
   - **Assistants** — opens **Assistants** → **Project Assistants** with the selected MCP server in the **MCP servers** filter.
   - **Skills** — opens **Skills** → **Project Skills** with the selected MCP server in the **MCP Servers** filter.
   - **Workflows** — opens **Workflows** → **All Workflows** with the selected MCP server in the **MCP Servers** filter.
4. Review the filtered list. Every row is an asset that uses the selected MCP server and is visible to the current user.

A list opened from a badge shows only the MCP filter. Filters saved earlier for that list are not applied, so the result matches the number on the badge as closely as visibility allows.

### Assistants Filtered by MCP Server

The **Assistants** badge opens **Project Assistants** with the **MCP servers** filter pre-selected. An assistant is listed when the selected MCP server is attached to it and enabled, including assistants that use the server in custom mode. See [Filtering Assistants](../../../assistants/index.md#filtering-assistants).

### Skills Filtered by MCP Server

The **Skills** badge opens **Project Skills** with the **MCP Servers** filter pre-selected. A skill is listed when the selected MCP server is attached to it and enabled. See [Managing Skills](../../../skills/manage-skills.md#viewing-skills).

### Workflows Filtered by MCP Server

The **Workflows** badge opens the **All Workflows** list with the **MCP Servers** filter pre-selected. A workflow is listed when the selected MCP server is attached and enabled on an assistant node or on a tool node in the workflow configuration. The **MCP Servers** filter is also available in the filter panel of **All Workflows** and **My Workflows**. See [Workflows Overview](../../../workflows/workflows-overview.md#filtering-workflows).

:::info
A badge can show a larger number than the rows in the opened list. The badge counts every asset that uses the server, including assets that the current user cannot see and marketplace assets. The opened list contains only the assets visible to the current user in that list.

A difference can also appear when assets were changed in the meantime or when the list is limited by other filters, for example **PROJECT** or **VISIBILITY**.
:::

## Work With the Filtered List

Once the list is open from the MCP page, it behaves like any other list of the same asset type:

- **Search.** Entering text in the search field narrows the results within the MCP-filtered set only. The MCP filter stays applied.
- **Change or add servers.** In **Assistants**, **Skills**, and **Workflows**, the **MCP Servers** filter is a multi-select. Additional servers can be selected, and an asset is shown when it uses any of the selected servers. See [Assistants](../../../assistants/index.md#filtering-assistants), [Managing Skills](../../../skills/manage-skills.md#viewing-skills), and [Workflows Overview](../../../workflows/workflows-overview.md#filtering-workflows).
- **Clear the filter.** Remove the MCP server from the filter, or click **Clear all**, to return to the default list. The MCP server is also removed from the page address.
- **Share the view.** The filter is part of the page address, so the filtered list can be bookmarked or shared with another user. The other user sees only the assets visible to them.
- **Feature disabled.** When the MCP feature is disabled on the deployment, the lists ignore a saved or shared MCP filter and remove it.

## Unknown MCP Server

When the page address contains an MCP server that was deleted or does not exist, the **Assistants**, **Skills**, and **Workflows** lists do not silently fall back to all assets. An empty state with the message below is shown instead, without an error notification:

> This MCP server could not be found.

Clear the MCP filter to return to the default list.

## View Usage in the Details Panel

Selecting an MCP server in the catalog opens the details panel on the right. The **USAGE** section shows **Linked resources**, with the same three badges as the Assignments column. The separate **Usage Count** value that existed in earlier releases is no longer shown.

![MCP server details panel with linked resources](./images/mcp-management-details-panel.png)

## Delete an MCP Server

An MCP server that is in use cannot be deleted. This protects assets from losing a server that they depend on.

1. Open the row menu of the server and select **Delete**, or open the details panel and click **Delete Server**.
2. Review the confirmation dialog and click **Delete**.

The dialog explains what happens to entries that are not in use:

- Disabled entries of the server are removed from other assets.
- Disabled custom copies stay in their assets but lose their link to the catalog.
- For Workflows, only the stored link is removed. The workflow definition (YAML) is not edited.

When at least one Assistant, Skill, or Workflow still uses the server with an enabled entry, the deletion is refused. The dialog stays open, a notification states how many assets of each type depend on the server, and the server remains in the catalog.

![Delete refused for an MCP server that is in use](./images/mcp-management-delete-refused.png)

The same rule applies to the counts: enabled custom copies block the deletion like any other enabled use, while disabled entries never do. To delete the server, switch off or remove the server in the listed assets first, then repeat the deletion. Servers with no enabled use are deleted as before.

## Unavailable MCP Servers in Workflows

A workflow can reference an MCP server that is no longer available, because the server was deleted, deactivated, or made non-public. When such a workflow is saved or validated in the workflow editor, each unavailable server is reported as a separate issue:

> MCP server 'Demo-Deleted' is not available. Remove it, choose another server, or set `enabled: false`.

The message is the same for all three reasons. The editor shows where the problem is:

- The **Issues** panel lists every occurrence, with a **Go to Issue** button that opens the place in the workflow.
- Affected nodes are outlined in red on the canvas. This applies to tool nodes and to assistant nodes.
- In a tool node, the message appears under the MCP server selector. In an assistant node, the unavailable server is shown as a red card in the MCP section.

![Issues panel with unavailable MCP servers in a workflow](./images/workflow-unavailable-mcp-issues.png)

![Tool node form with the unavailable MCP server error](./images/workflow-unavailable-mcp-node-form.png)

Nothing is removed or disabled automatically when a workflow is saved. To resolve an issue, remove the server from the node, select another server, or set `enabled: false` for the entry.

For a tool node, a server that exists but cannot be reached is reported in the same way with the message `MCP server '<name>' could not be reached. Try again or check its address.`

## Typical Scenarios

### Check the Impact Before Removing an MCP Server

1. Open **MCPs management** and find the MCP server to be removed.
2. Check the three badges. If all are `0`, no asset depends on the server.
3. If a count is greater than zero, click the badge and review the listed assets. Keep in mind that the badge can include assets that are not visible in the list.
4. Update the affected assets to use another MCP server, or notify their owners, and then remove or disable the server.

### Find the Most Used MCP Servers

1. Click the **Assignments** header twice to sort in descending order.
2. Review the servers at the top of the list, then click a badge to see which assets use them.

### Find Every Skill That Uses a Specific Server

1. Click the **Skills** badge of the MCP server.
2. Open each skill from the list to review or update its MCP configuration. See [Managing Skills](../../../skills/manage-skills.md).

### Find Every Workflow That Uses a Specific Server

1. Click the **Workflows** badge of the MCP server.
2. Open each workflow from the list and review the MCP server on its assistant and tool nodes. See [Workflows Overview](../../../workflows/workflows-overview.md).

## Related Documentation

- [Adding an MCP Server](./adding-an-mcp-server.md)
- [MCP Integration Credentials](./mcp-integration-credentials.md)
- [Assistants](../../../assistants/index.md#filtering-assistants)
- [Managing Skills](../../../skills/manage-skills.md)
- [Workflows Overview](../../../workflows/workflows-overview.md#filtering-workflows)
- [Enterprise Features](../../../getting-started/enterprise-features.md)
