---
id: users
title: Users Management
sidebar_label: Users
sidebar_position: 3
pagination_prev: user-guide/project-user-management/index
pagination_next: null
description: View and manage all platform users in AI/Run CodeMie. Inspect user details, manage project assignments, deactivate or reactivate users, and export users to CSV.
---

# Users Management

:::info Access levels
**Platform Admins and Maintainers** can view user details, manage project assignments, and assign platform roles including the Auditor flag.

**Auditors** have read-only access — all user details and budget spend data are visible, but create, edit, deactivate, and role-change controls are not available.

**Platform Admins** who are not also Maintainers or Auditors can [export users to a CSV file](#export-users-to-csv). The export is not available to Maintainers, Auditors, or Project Admins.

Regular users manage project members from the [Projects Management](./projects.md) page.
:::

:::info Admin configuration required
Users Management is only available when **Platform-managed mode** is enabled. If this tab
is not visible, ask your administrator to follow the
[Platform-managed Mode Configuration](../../admin/configuration/access-control/platform-managed-mode-configuration.md)
guide.
:::

:::note IdP-managed mode
In [IdP-managed mode](../../admin/configuration/access-control/idp-managed-mode-configuration.md) (Enterprise package), the identity provider (IdP) owns users and the administrator role. Changes to these data are made in the IdP and reach the platform with the next run of the sync job. The controls for these changes are hidden in the interface, and the platform API refuses the requests. The user type and the maintainer and auditor flags are read-only.
:::

The Users Management page gives Platform Admins a unified view of all users registered on the
platform, their roles, and their project memberships. From this page, Platform Admins and
Maintainers can filter users, inspect individual user details, manage project assignments, and
deactivate or reactivate users.

To access Users Management, click the **Profile** icon in the bottom-left corner → **Settings → Administration → Users management**.

## Users List

The users list displays all platform users in a searchable, filterable table.

![Users Management list — the default project is labeled Default in the Projects column](./images/users-list.png)

### Columns

| Column            | Description                                                                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Name**          | Display name. Deactivated users carry a **Deactivated** label under the name                                                                         |
| **Email**         | User's email address                                                                                                                                 |
| **User Type**     | `Regular` or `External` — see [External User](../getting-started/glossary.md#external-user-availableforexternal)                                     |
| **Project Admin** | Whether the user holds Project Admin role in any project                                                                                             |
| **Super Admin**   | Whether the user has platform-wide Super Admin privileges                                                                                            |
| **Projects**      | Badge list of projects the user is assigned to. The default project is shown first and labeled **Default** — see [Default Project](#default-project) |
| **Actions**       | Row-level actions (view details, assign or reset budgets, deactivate or reactivate the user)                                                         |

### Filtering

Use the filter bar at the top of the list to narrow results:

- **Search** — filter by name or email
- **Project** — show only users assigned to a specific project
- **Budget** — show only users assigned to a specific budget (available to Platform Admins and Maintainers when budget management is enabled)
- **Platform Role** — filter by `User`, `Project Admin`, or `Super Admin`
- **Status** — `All` (default), `Active`, or `Deactivated`

Click **Clear All** to reset all active filters.

![Users Management list with the Status filter and a user marked with the Deactivated label](./images/users-status-filter.png)

:::tip Open a project's members from Projects Management
On the [Projects Management](./projects.md#projects-list) page, click a project's **Users** badge
to open this page with the **Project** filter already set to that project.
:::

:::tip Open a budget's users from the Budgets page
On the [Budgets](../budget-management/index.md#users-column) page, click a budget's **Users** badge
to open this page with the **Budget** filter already set to that budget. Filters from your previous
visit to this page are not applied for this arrival.
:::

### Open a Member from Projects Management

Selecting **Details** for a member in the **Members** tab of a project (see
[View a Member in Users Management](./projects.md#view-a-member-in-users-management)) opens this
page with the member's email in the **Search** field. The member's user ID is passed in the page
URL, so the exact account is identified even when other users have similar names.

If the member's email is contained in other emails, all matching users are listed and the selected
member's row is highlighted.

![Users Management opened from the Members tab — the search shows the member's email and the selected row is highlighted](./images/users-search-member-highlight.png)

In the example, `ann@codemie.ai` is also part of `joann@codemie.ai`, so both users are listed.
The row for `ann` is highlighted as the selected member.

If the selected member is not on the current results page, no row is highlighted and the message
"Selected user is not on this page, refine the search" is displayed above the table. In this case,
the search or filters can be narrowed, or another page opened, to find the member.

The highlight is tied to the selected member and is removed when any filter changes, including
typing in the **Search** field. To restore the highlight, select **Details** for the member in the
**Members** tab again.

Names and emails entered manually in the **Search** field work as before.

## Export Users to CSV

Platform Admins can download the selected users as a CSV file that opens in a spreadsheet application. The export is available only to Platform Admins who are not also Maintainers or Auditors.

### Export Selected Users

1. Open **Settings → Administration → Users management**.
2. Apply the filters and search if needed, then select the users. **Select All** selects every user that matches the active filters and search, across all pages. With no filters applied, this is the complete user list, including deactivated and deleted users.
3. Click **Bulk Actions → Export Selected as CSV**.

   ![Bulk Actions menu with the Export Selected as CSV option](./images/users-export-bulk-actions-menu.png)

4. In the **Export Selected as CSV** dialog, review the number of selected users and the current filters.

   ![Export Selected as CSV dialog with the file name field and column checkboxes](./images/users-export-csv-dialog.png)

5. Optionally enter a **File name**. The `.csv` extension is added automatically. When the field is empty, the file is named `users-export-<date>.csv`, where the date is the current date in UTC.
6. Select the columns to include: **Name**, **Email**, **User Type**, **Projects**. All columns are selected by default, and at least one must stay selected.
7. Click **Export**. The browser downloads the file.

:::warning Filtered exports are not the complete list
The export contains only the selected users. An export taken with filters or search applied is not the complete list of platform users. To export every user, clear all filters and the search before using **Select All**.
:::

### CSV File Format

| Column        | Content                                                                                      |
| ------------- | -------------------------------------------------------------------------------------------- |
| **Status**    | Always included, always first. `Active`, or `Inactive` for deactivated and deleted users     |
| **Name**      | Display name. Optional                                                                       |
| **Email**     | Email address. Optional                                                                      |
| **User Type** | `regular`, `external`, or `service_account`. Optional                                        |
| **Projects**  | All projects of the user, personal projects included, separated by `;` in one cell. Optional |

- The columns always appear in this order, regardless of the order in which the checkboxes were selected.
- The file has one header row and one row per selected user, in the order of the selection.
- A text cell that starts with `=`, `+`, `-`, or `@` is prefixed with an apostrophe (`'`), so that a spreadsheet application does not run it as a formula.

### Export Errors

If the export fails, the dialog stays open and displays an error, and no file is downloaded. The export can be retried.

## User Details

Click the **⋮ (Actions)** menu on a user row, or click the user's name, to open the
**User Details** panel.

The panel shows:

- **Avatar** and display name
- **User Type**: `Regular` or `External`
- **Email**: user's email address
- **Platform Roles** block — Admin, Maintainer, and Auditor toggles (visible to Platform Admins and Maintainers only)
- **Projects** table — list of projects the user is assigned to, with their role in each and the user's default project
- **Budget Spending** widget — current budget consumption for the selected user (see below)

![User Details panel for a Regular user](./images/user-details-regular.png)

![User Details panel for an External user](./images/user-details-external.png)

### Platform Roles

The **Platform Roles** block is visible to Platform Admins and Maintainers in the User
Details panel. It displays toggles for the three elevated flags: **Admin**, **Maintainer**,
and **Auditor**.

![User Details panel — Platform Roles block with Auditor, Admin, and Maintainer toggles](./images/user-details-platform-roles.png)

To assign the Auditor flag to a user:

1. Open the **User Details** panel for the target user.
2. In the **Platform Roles** block, toggle the **Auditor** switch on.
3. Click **Save**.

![Auditor switch toggled on for a regular user](./images/user-details-auditor-enabled.png)

To remove the flag, toggle the switch off and save.

:::note
If the user already holds Admin or Maintainer status, the Auditor switch is shown disabled.
The tooltip reads: _"Admin and Maintainer already include full platform access — the Auditor
flag has no effect for this user."_

![Auditor switch shown disabled with an explanatory tooltip when the user is already Admin or Maintainer](./images/user-details-auditor-disabled-tooltip.png)

The stored flag value is not modified.
:::

### Budget Spending

The **Budget Spending** widget is displayed at the bottom of the User Details panel and shows
the current budget consumption for the selected user across all three budget categories.

![User Details panel as seen by an Auditor — read-only, no Platform Roles block or edit controls](./images/auditor-user-details-readonly.png)

| Column               | Description                                                          |
| -------------------- | -------------------------------------------------------------------- |
| **Category**         | Budget category: **Platform**, **CLI**, or **Premium models**        |
| **Current Spending** | Amount spent in the current budget period (USD)                      |
| **Budget Limit**     | The configured maximum spend for the period (USD)                    |
| **Budget Reset**     | The date and time when the budget counter resets                     |
| **Time Until Reset** | Days, hours, and minutes remaining until the next budget reset       |
| **Progress**         | Visual progress bar showing consumption relative to the budget limit |

Each row represents one budget category. A row is shown only for categories that have a
budget configured for the user.

:::tip
If the widget shows no data, no budget has been configured for the selected user. Budget limits
are set up by a platform administrator via the LiteLLM integration. See
[LiteLLM Budget Configuration](../../admin/configuration/extensions/litellm-proxy/budget-configuration.md)
for details.
:::

:::info Prerequisites
The Budget Spending widget requires:

- **Platform-managed mode** enabled (`ENABLE_USER_MANAGEMENT=True`). See
  [Platform-managed Mode Configuration](../../admin/configuration/access-control/platform-managed-mode-configuration.md).
- **Budget management** enabled (`viteEnableBudgetManagement: true`). See
  [Platform Administration](../../admin/configuration/codemie/platform-administration.md).
  :::

## Manage a User's Project Assignments

From the **User Details** panel you can add or remove project memberships without leaving
the user record.

### Add a Project Assignment

1. In the **User Details** panel, click **Add Project**.
2. Select a project from the **Project** dropdown.
3. Optionally, turn on **Set as default** to make this project the user's
   [default project](#default-project) in the same step.
4. Click **Add**.

![Add Project dialog with a project selected and the Set as default switch turned on](./images/add-project-set-default.png)

The new assignment appears in the **Projects** table immediately with the **User** role. To
grant **Project Admin**, change the role in the **Role** column afterwards.

If the project is added but setting it as default fails, the message _"User added to project,
but the default project was not changed"_ is shown. The membership is kept and the previous
default project stays in place.

### Remove a Project Assignment

1. In the **User Details** panel, locate the project in the **Projects** table.
2. Click **Unassign** next to that project.
3. Confirm the removal.

The user loses access to that project immediately. Their account is not affected. If the
removed project was the user's default project, a new default is determined automatically —
see [How the Default Project Is Determined](#how-the-default-project-is-determined).

## Deactivate and Reactivate a User

Deactivating a user blocks their access to the platform without deleting the account. The
user's projects, roles, and budgets are kept, so access can be restored later by reactivating
the user.

### Who Can Deactivate and Reactivate Users

Platform Admins and Maintainers can deactivate and reactivate users, with these rules:

- Nobody can deactivate or reactivate their own account.
- Only a Maintainer can deactivate or reactivate another Maintainer.
- The last active Maintainer and the last active Platform Admin cannot be deactivated. Assign
  the role to another user first.

Auditors see the users list but not these actions.

### Deactivate a User

1. In the users list, click the **⋮ (Actions)** menu on the user's row.
2. Select **Deactivate user**.
3. In the **Deactivate user?** dialog, click **Deactivate**.

![Actions menu on a user's row with the Deactivate user option](./images/user-deactivate-action.png)

![Deactivate user? confirmation dialog](./images/user-deactivate-dialog.png)

The message _"User deactivated successfully"_ confirms the change, and the user is shown with
the **Deactivated** label.

### Reactivate a User

1. In the users list, find the deactivated user. To show only deactivated users, set the
   **Status** filter to `Deactivated`.
2. Click the **⋮ (Actions)** menu on the user's row and select **Reactivate user**.
3. In the **Reactivate user?** dialog, click **Reactivate**.

![Users list filtered by the Deactivated status, with the Reactivate user option in the Actions menu](./images/user-reactivate-action.png)

The message _"User reactivated successfully"_ confirms the change.

### What Deactivation Changes

While a user is deactivated:

- The user cannot sign in. A session that is already open stops working within about half a
  minute.
- The user cannot be added to projects or knowledge bases, and cannot be given a budget, a
  platform role, or a new default project. Bulk assignments that include a deactivated user are
  refused with a message about the deactivated users. In a CSV import of project members, the
  rows of deactivated users are marked with an error in the preview and left out of the import.
- User pickers, for example when adding project members, do not offer the user.
- Schedulers and webhooks owned by the user do not run. Each scheduled run that comes due is
  recorded in the scheduler's run history with the status skipped.
- The user's MCP server authorizations are removed.
- In a project's **Project Members** table, the user is still shown, with the **Deactivated**
  label and the **Role** dropdown disabled, so the membership can be removed.

![Project Members table with a deactivated user: the Deactivated label and a disabled Role dropdown](./images/project-members-deactivated.png)

### What Reactivation Restores

Reactivation restores the user's access with the same projects, roles, and budgets as before.
If a project budget was created while the user was deactivated, the user also gets a share of
that budget.

MCP server authorizations removed at deactivation are not restored. After reactivation, the
user signs in again to each MCP server that requires it.

## Default Project

Each user who belongs to at least one project has exactly one **default project**. The default
project decides which project budget pays for the user's LLM usage when a request is not tied to
a specific project — for example, chatting with a Marketplace assistant from a project the user
is not a member of, or running a CLI agent without a configured project. For the full billing
rules, see [Default Project in Budget Management](../budget-management/index.md#default-project).

Assigning a default project is useful when a user works across several projects and the
organization needs that user's spend charged to one predictable project budget — for example,
the budget of the user's department.

:::note
The default project described here is unrelated to the Keycloak **Assign Default Project**
mapper. That mapper only creates a personal project in Keycloak-managed mode.
:::

### How the Default Project Is Determined

| Priority | Default project                                                                    |
| -------- | ---------------------------------------------------------------------------------- |
| 1        | The project an administrator explicitly set as default                             |
| 2        | If none is set — the user's personal project (the project named after their email) |
| 3        | If the user has no personal project — the first of the user's projects by name     |

Because of these fallbacks, the **Users** list and the **User Details** panel always mark one
project as default for every user who has projects, even when no administrator has set one.

A user can have only one default project at a time. Setting a new default replaces the previous
one; the previous project stays an ordinary membership with the same role.

The default project is always one of the user's own projects. When the membership of the
default project is removed — individually, through **Bulk Actions**, or from the project's
members list — the explicit default is cleared and the next rule in the table applies.

### Viewing the Default Project

- **Users list** — in the **Projects** column, the default project is shown as the first badge
  and is prefixed with the label **Default** (tooltip: _"Default project"_).
- **User Details** — the **Projects** table has a **Default** column. The radio button of the
  default project is selected.

![User Details panel — Projects table with the Default column; data-platform is the default project](./images/user-details-default-project.png)

### Set a User's Default Project

1. Open the **User Details** panel for the user.
2. In the **Projects** table, select the radio button in the **Default** column next to the
   project that should become the default.

The change is saved immediately — there is no confirmation dialog and no **Save** button. The
message _"Default project set successfully"_ confirms the change. If the change fails, the
previous selection is restored and an error message is shown.

A project can also be made the default while adding it to the user — see
[Add a Project Assignment](#add-a-project-assignment).

The new default applies to the user's subsequent requests within about a minute. Spend already
recorded is not moved to the new project.

### Permissions

| Role                                | View default project | Change default project |
| ----------------------------------- | -------------------- | ---------------------- |
| **Platform Admin** / **Maintainer** | ✅                   | ✅                     |
| **Auditor**                         | ✅                   | ❌                     |
| **Project Admin**                   | ❌                   | ❌                     |
| **User**                            | ❌                   | ❌                     |

Auditors see the **Default** column with all radio buttons disabled. In **Users Management**,
Project Admins cannot set the default project, and users cannot choose their own default
project. Setting a default for many users at once through **Bulk Actions** in **Users Management**
is not supported.

Project Admins can instead make their own project the default project of its members, one at a
time or in bulk, from the project's **Members** tab. The project must have an assigned budget.
See [Set the Project as a Member's Default Project](./projects.md#set-the-project-as-a-members-default-project).

![User Details panel as seen by an Auditor — the Default column is visible, all radio buttons are disabled](./images/auditor-user-details-readonly.png)
