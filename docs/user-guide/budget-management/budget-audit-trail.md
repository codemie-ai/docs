---
id: budget-audit-trail
title: Budget Audit Trail
sidebar_label: Budget Audit Trail
sidebar_position: 4
pagination_prev: user-guide/budget-management/budget-management
pagination_next: null
---

import EnterpriseFeature from '@site/src/components/EnterpriseFeature';

# Budget Audit Trail

<EnterpriseFeature />

The **Audit** tab on the project details page lists the budget changes made to a project. Each entry shows what changed, the previous and new values, who made the change, and, for changes sent to the enforcement provider, the sync outcome. Administrators and maintainers use the tab to establish what a project budget or member allocation was at a given time when they investigate a budget or spend dispute.

## Access

Path: **Profile → Settings → Administration → Projects Management → select a project → Audit**

The tab is available to Administrators, Maintainers and Project Admins. Auditors cannot open it. Personal projects do not have an Audit tab.

## Columns

Each row is one recorded event.

![Audit tab with the filters and budget change events](./images/audit-tab-table.png)

| Column      | Content                                                                                                                                             |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **When**    | Date and time of the change. The newest event is listed first. Click **When** to reverse the order                                                  |
| **Who**     | Name and email of the user who made the change. Changes made by the platform itself show **system**                                                 |
| **Area**    | Area of the change: **Budget**, **Members**, **Settings** or **Account**                                                                            |
| **Subject** | Budget, budget group or member that the change applies to. Member events show the member                                                            |
| **Action**  | Type of change as a badge. See [Actions](#actions)                                                                                                  |
| **Values**  | Changed fields as previous and new values, followed by additional details of the event. See [Reading the Values Column](#reading-the-values-column) |

Dates and times use the `MM/dd/yyyy, HH:mm:ss` format. The date format of the user profile does not change this format.

## Actions

| Action                               | Recorded when                                                                                       |
| ------------------------------------ | --------------------------------------------------------------------------------------------------- |
| **Budget updated**                   | A project budget is changed. Only fields with an actual change are listed                           |
| **Budget rebalanced**                | The member distribution of a project budget is recalculated                                         |
| **Budget reset**                     | The spend counters of a project budget are reset                                                    |
| **Budget group rebalanced**          | The member distribution of a project budget group is recalculated                                   |
| **Budget group reset**               | The spend counters of a project budget group are reset                                              |
| **Allocation overridden**            | A fixed limit is set for a member. The replaced and new values are listed                           |
| **Override cleared**                 | A member's fixed limit is removed. The removed values and the restored calculated values are listed |
| **Allocation rebalanced**            | A member's allocation changed because of a rebalance                                                |
| **Spend reset**                      | A member's spend was reset as part of a project budget reset                                        |
| **Member Spend Enforcement Updated** | **Enforce member spend limits** is turned on or off. The change is recorded once, as this event     |

Other event types show the label defined by the platform for that event.

## Actions That Affect Several Members

A rebalance or a reset of a budget or budget group is recorded as one row. The **Action** badge shows the number of affected members, for example **12 members**. Click the badge to open the **Affected members** list. The list shows one row for each member and its effect:

![Affected members list opened from the Audit tab](./images/affected-members-popup.png)

| Column              | Content                                                         |
| ------------------- | --------------------------------------------------------------- |
| **Member**          | Name and email of the member                                    |
| **Budget category** | Platform, CLI or Premium Models                                 |
| **Field**           | Changed field                                                   |
| **Values**          | Previous and new value of the field                             |
| **Sync status**     | Sync outcome for this member. See [Sync Outcome](#sync-outcome) |

Members whose allocation did not change are not listed.

## Reading the Values Column

- Each changed field appears as **Field: previous → new**. The previous value is shown in red and the new value in green.
- The first three changes are shown inline. Click **+N more** to show the rest, and **Show less** to collapse them.
- **Unavailable** is shown for a previous or new value that was not recorded. Events recorded before values were captured show **Unavailable** for every value. No value is inferred.
- **Description changed** and **Category allocation changed** are shown instead of values for budget group changes that record only the name of the changed field.
- For project budget events, the first line of the column is **Category**, with the budget category, for example `premium_models`.
- Additional details of the event follow the changes. **Domain** is shown only when it differs from the **Area**. **Actor ID** and other event attributes, for example **Project role**, are also shown. Technical attributes such as the correlation ID, the currency and the unit are not shown.
- A **Sync outcome** row is shown for changes sent to the enforcement provider. See [Sync Outcome](#sync-outcome).

## Sync Outcome

A change to a project budget or a member allocation is sent to the enforcement provider, which applies the limit. The **Sync outcome** row in the **Values** column, and the **Sync status** column in the **Affected members** list, show the result of that sync:

| Value     | Meaning                                                                                                                |
| --------- | ---------------------------------------------------------------------------------------------------------------------- |
| `ok`      | The change was synced to the enforcement provider and is enforced                                                      |
| `noop`    | No enforcement provider is registered. Nothing was synced, and the outcome is neither success nor failure              |
| `pending` | The sync result is not confirmed. The recorded and the enforced values may differ                                      |
| `failed`  | The change was saved, but the sync to the enforcement provider failed. The recorded and the enforced values may differ |

The current enforced limit is shown on the project page, in the budget and member allocation views. Use the project page to check the present limit.

## Filters, Sorting and Pagination

| Control             | Purpose                                                                      |
| ------------------- | ---------------------------------------------------------------------------- |
| **Area**            | Shows only the selected areas                                                |
| **Action**          | Shows only the selected actions                                              |
| **Actor**           | Shows only the changes made by the selected user. **Anyone** shows all users |
| **From** and **To** | Limit the events to a date and time range                                    |
| **Clear filters**   | Removes all filters and restores the default order                           |
| **When**            | Sorts the events by date and time                                            |

Filtering, sorting, counting and pagination are performed on the server. The table shows the total number of events and the page size can be changed below the table.

## Recording Limits

- Only changes recorded after the audit values were introduced show previous and new values. Earlier changes show **Unavailable**.
- A project budget reset records that the reset happened. The erased spend amount is not recorded for project budget resets.
- A personal budget spend reset is recorded in the global activity log, not in the project Audit tab.
- The tab records divergence between the saved and the enforced values, but it does not resolve it, and it does not offer a filter for divergent events.
- When activity recording is disabled for the project, the tab shows **Activity recording is disabled for this project.** instead of the events.

## See Also

- [Project Budgets](./project-budgets.md) — creating project budgets, tracking spend and member allocations
- [Confirming an Enforcement Change](./project-budgets.md#confirming-an-enforcement-change) — how the enforcement toggle is confirmed
- [Budget Management](./index.md) — budget types, categories and enforcement behavior
- [Project Budget Management](../../admin/configuration/codemie/project-budget-management.md) — platform configuration and background jobs
