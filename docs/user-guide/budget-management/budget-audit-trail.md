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

The **Audit** tab on the project details page lists the budget changes made to a project. Each entry shows what changed, the previous and new values, who made the change, and, for budget changes, the sync status reported by the enforcement provider. Administrators and maintainers use the tab to establish what a project budget or member allocation was at a given time when they investigate a budget or spend dispute.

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

A rebalance or a reset of a budget or budget group is recorded as one row. The link below the **Action** badge shows the number of affected members and the number of failures, for example **12 members · 2 failures**. When the event has member details but no change could be confirmed, the link is **View details**. Click the link to open the **Affected members** list. The list shows one row for each member and its effect:

![Affected members list opened from the Audit tab](./images/affected-members-popup.png)

| Column              | Content                                                      |
| ------------------- | ------------------------------------------------------------ |
| **Member**          | Name and email of the member                                 |
| **Budget category** | Platform, CLI or Premium models                              |
| **Values**          | Changed fields, each with the previous and new value         |
| **Sync status**     | Sync status for this member. See [Sync Status](#sync-status) |

Members whose allocation did not change are not listed. After a reset, the list also includes the members whose reset failed or whose spend could not be read. These members are not counted as affected.

When an action is recorded in the project only as changes of individual members, for example a bulk action across several projects, these changes are also grouped into one row. The row shows the project as its subject and does not list the changed values, which are available in the **Affected members** list. If a sync failed or its result is unknown, the **Sync status** line shows **Failed for at least one member** or **Result Unknown for at least one member**.

## Reading the Values Column

- Each changed field appears as **Field: previous → new**. The previous value is shown in red and the new value in green.
- The first three changes are shown inline. Click **+N more** to show the rest, and **Show less** to collapse them.
- **Unavailable** is shown for a previous or new value of a changed field that was not recorded. No value is inferred.
- **—** is shown for a previous or new value that was recorded as empty, for example a cleared description.
- Amounts are shown in dollars and cents. More decimal places are shown when rounding to cents would misreport the recorded amount, for example `$300.099`.
- **Description changed** and **Category allocation changed** are shown instead of values for budget group changes that record only the name of the changed field.
- The first line of the column is **Sync status**, when the event has one. See [Sync Status](#sync-status).
- For project budget events, the **Category** line shows the budget category: **Platform**, **CLI** or **Premium models**.
- For budget group events, category fields are shown with the category name, for example **CLI share (%)**. A budget group reset also shows the sync status of each category, for example **CLI sync status**.
- Additional details of the event follow the changes. **Domain** is shown only when it differs from the **Area**. **Actor ID** and other event attributes, for example **Project role**, are also shown. Technical attributes such as the correlation ID, the currency and the unit are not shown.

## Sync Status

A change to a project budget or a member allocation is sent to the enforcement provider, which applies the limit. The **Sync status** line in the **Values** column, and the **Sync status** column in the **Affected members** list, show the result of that sync:

| Status             | Meaning                                                                                                                              |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| **Successful**     | The enforcement provider reported that the change was applied                                                                        |
| **Failed**         | The change was saved, but the sync to the enforcement provider failed. The recorded and the enforced values may differ               |
| **Result Unknown** | The sync result was not known when the event was recorded. The recorded and the enforced values may differ                           |
| **Not applicable** | The change required no sync, for example because no enforcement provider is registered. The status means neither success nor failure |

When a budget group action covers several categories, a failed sync in any of them is shown as **Failed** for the whole action. Failures of individual members are shown in the link below the **Action** badge and in the **Affected members** list. A status is not shown for events recorded before sync results were captured.

The current enforced limit is shown on the project page, in the budget and member allocation views. Use the project page to check the present limit.

## Filters, Sorting and Pagination

| Control             | Purpose                                                                                                            |
| ------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **Area**            | Shows only the selected areas                                                                                      |
| **Action**          | Shows only the selected actions                                                                                    |
| **Actor**           | Shows only the changes made by the selected user. **Anyone** shows all users                                       |
| **From** and **To** | Limit the events to a date and time range                                                                          |
| **Divergent only**  | Shows only the actions where the sync failed or its result is unknown, including the results of individual members |
| **Clear filters**   | Removes all filters and restores the default order                                                                 |
| **When**            | Sorts the events by date and time                                                                                  |

Filtering, sorting, counting and pagination are performed on the server. The table shows the total number of events and the page size can be changed below the table.

## Recording Limits

- Only changes recorded after the audit values were introduced show previous and new values. Earlier changes show only the details that were recorded at that time.
- A project budget reset records that the reset happened. The **Affected members** list does not show the erased spend amount.
- A personal budget spend reset is recorded in the global activity log, not in the project Audit tab.
- The tab shows a possible divergence between the saved and the enforced values, but it does not resolve it. A recorded status is not updated when a later sync succeeds.
- When activity recording is disabled for the project, the tab shows **Activity recording is disabled for this project.** instead of the events.

## See Also

- [Project Budgets](./project-budgets.md) — creating project budgets, tracking spend and member allocations
- [Confirming an Enforcement Change](./project-budgets.md#confirming-an-enforcement-change) — how the enforcement toggle is confirmed
- [Budget Management](./index.md) — budget types, categories and enforcement behavior
- [Project Budget Management](../../admin/configuration/codemie/project-budget-management.md) — platform configuration and background jobs
