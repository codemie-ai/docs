---
id: projects
title: Projects Management
sidebar_label: Projects
sidebar_position: 2
pagination_prev: user-guide/project-user-management/index
pagination_next: null
description: Create, configure, and manage projects in AI/Run CodeMie. Add project members, assign roles, set the project as a member's default project, and import users via CSV.
---

# Projects Management

Projects are isolated workspaces that group your assistants, workflows, data sources, and
integrations. Every user can create their own projects and manage team membership within them.
Platform Admins can view and manage all projects across the platform. **Auditors** have
read-only visibility of all platform projects and their spending data; create, edit, delete,
and member management controls are not available to them.

![Project details as seen by an Auditor — spending data visible, no create/edit/delete controls](./images/auditor-project-details-readonly.png)

To access Projects Management, click the **Profile** icon in the bottom-left corner → **Settings → Administration → Projects management**.

:::info Admin configuration required
Projects Management is only available when **Platform-managed mode** is enabled. If the
**Projects management** tab is not visible, ask your administrator to follow the
[Platform-managed Mode Configuration](../../admin/configuration/access-control/platform-managed-mode-configuration.md)
guide.
:::

:::note IdP-managed mode
In [IdP-managed mode](../../admin/configuration/access-control/idp-managed-mode-configuration.md) (Enterprise package), the identity provider (IdP) owns project membership. The controls for these changes are hidden in the interface, and the platform API refuses the requests. Changes are made in the IdP and reach the platform with the next run of the sync job.
:::

## Projects List

The projects list displays all projects you have access to. For each project, the table shows:

- **Name** — the project name (always lowercase)
- **Last update** — date and time of the most recent change
- **Created** — date the project was created
- **Assignments** — entity counts for linked items (users, assistants, workflows, data sources,
  and other resources), shown as icons with numbers
- **Users** — total number of members in the project, shown as a user-icon badge with the count.
  Clicking the badge opens [Users Management](./users.md) with that project already applied in the
  **Project** filter, so you see only its members. A project with no members shows **0**.
  The badge is clickable only for Platform Admins, Maintainers, and Auditors; other users see the
  count without a link.
- **Actions** — row-level actions: **View**, **Edit**, **Delete**, and **Change ownership**
  (available to Platform Admins and Project Admins; not shown for personal projects)

![Projects list](./images/projects-list.png)

### AI Attribution Status and Filter

When [AI Attribution](../analytics/ai-attribution.md) is enabled for the deployment, the projects list
adds an **AI Attribution** column and an **AI Attribution** filter. The column shows whether the
AI Attribution (CLI analytics) setting is switched on for each project, so projects that collect
AI Attribution data can be found without opening each one.

![Projects list with the AI Attribution column and filter](./images/projects-list-ai-attribution.png)

| Column value | Meaning                                                                                                                     |
| ------------ | --------------------------------------------------------------------------------------------------------------------------- |
| **Enabled**  | AI Attribution is switched on for the project.                                                                              |
| **Disabled** | AI Attribution is switched off for the project.                                                                             |
| **N/A**      | The setting is not visible to the current user for this project. The tooltip reads _You don't have access to this setting_. |

**N/A** never means **Disabled**. The status of a project is visible to Platform Admins and
Maintainers on every project, and to Project Admins on the projects they administer.

To list only the projects with AI Attribution enabled:

1. Open the **AI Attribution** filter above the table.
2. Select **AI Attribution enabled**.

The list returns to the first page and shows only projects with the status **Enabled**. The filter
combines with the search and the other filters, and the page count matches the filtered result. If
no project matches, the list shows the empty-results message. To restore the full list, select
**All projects** in the same filter. The selection is remembered between visits, and **Clear All**
resets only the search.

![Projects list filtered to projects with AI Attribution enabled](./images/projects-list-ai-attribution-filter.png)

:::note Availability
The column and the filter are shown only when the `features:cliAnalytics` feature is enabled for the
deployment (Enterprise package; see
[Customer Feature Configuration](../../admin/configuration/codemie/customer-feature-configuration.md))
and the user is a Platform Admin, a Maintainer, or a Project Admin of at least one project.
Auditors and project members without the Project Admin role see neither.
:::

#### API and SDK

The same filter is available in `GET /v1/projects` as the optional `cli_analytics_enabled` query
parameter. When the parameter is omitted, no AI Attribution restriction applies. `true` returns
only projects with the setting enabled, and `false` only projects with it disabled. Results are
limited to the projects whose setting the caller may see, so the filter never reveals the status
of hidden projects.

The Python and Node.js SDKs expose the parameter on the list-projects call:

- Python: `ProjectService.list_projects(cli_analytics_enabled=True)`
- Node.js: `ProjectService.listProjects({ cli_analytics_enabled: true })` (`client.projects`)

An omitted argument does not send the parameter, and `False` stays a real filter.

## Create a Project

1. Click the **Create** button in the top-right corner of the Projects Management page.
2. In the **Create Project** dialog, fill in:
   - **Name** (required) — a unique project name. Must be **lowercase only**.
   - **Description** (required) — a plain-text description of the project.
3. Click **Create**.

The new project appears in the list immediately without a page reload.

![Create Project dialog](./images/create-project.png)

:::note
Project names must be **lowercase**. Uppercase characters are not accepted.
:::

## Open a Project

Click the **⋮ (Actions)** menu on any project row and select **View**, or click directly on
the project name. This opens the **project detail page**.

The project detail page is organized into tabs. The tabs available depend on the user's role
and the features enabled for the deployment:

| Tab              | Visible to                             | Requires                                     |
| ---------------- | -------------------------------------- | -------------------------------------------- |
| **Overview**     | All project members                    | —                                            |
| **Members**      | All members (not on personal projects) | —                                            |
| **Models**       | Project Admins and Platform Admins     | `features:projectModelOverride` flag enabled |
| **Budgets**      | Members with budget view access        | `features:budgetManagement` flag enabled     |
| **Integrations** | Project Admins and Platform Admins     | —                                            |

The **Budgets** tab also requires the `codemie-enterprise` package. Without it, the tab is hidden even when the `features:budgetManagement` flag is enabled.

The **Overview** tab shows:

- Project **description**, **type**, **created by**, and timestamps
- **Total users** count and **last access** date
- Quick-action links to other project tabs

![Project detail page with members table](./images/project-detail.png)

## Edit a Project

1. Click the **⋮ (Actions)** menu on a project row and select **Edit**.

![Project row actions menu](./images/project-actions.png)

2. In the **Edit Project** dialog, update the **Description**.
3. Click **Save**.

:::note
The project **name cannot be changed** after creation. If you need a different name, delete
the project and create a new one with the desired name.
:::

![Edit Project dialog](./images/edit-project.png)

## Delete a Project

:::warning
A project can only be deleted if it contains **no associated entities** (no users, assistants,
workflows, data sources, or other items). If the project is not empty, deletion will be blocked
and an error will list the blocking entities.
:::

1. Click the **⋮ (Actions)** menu on the project row and select **Delete**.
2. Confirm the deletion.

The project is removed from the list immediately.

## Change Project Ownership

Platform Admins and Project Admins can transfer ownership of any project to another registered
user. Personal projects cannot have their ownership changed.

1. Click the **⋮ (Actions)** menu on the project row and select **Change ownership**.

![Project actions menu with Change ownership option highlighted](./images/project-change-ownership-menu.png)

2. In the **Change Ownership** dialog, the current owner is displayed.
3. In the **New owner** field, type to search by name or email, then select the target user
   from the results.

![Change Ownership dialog with new owner search open](./images/change-ownership-dialog.png)

4. Click **Confirm**.

A confirmation message appears and the projects list refreshes automatically to reflect the
updated owner.

:::note
The **Change ownership** option does not appear in the actions menu for personal projects.
:::

## Managing Project Members

From the **project detail page**, you can add, import, change roles for, and remove members.

### Add a User

1. Click **Add User to Project** on the project detail page.
2. In the **Select user** field, search for a user by name or email.
3. Select the user from the dropdown.

![Add User to Project — user search](./images/add-user-search.png)

4. In the **Role** dropdown, choose the role to assign:
   - **User** — standard project access
   - **Project Admin** — can manage project members and settings

![Add User to Project — role selection](./images/add-user-role.png)

5. Click **Add**.

The user appears in the Project Members table immediately.

:::info User not found in search?
If a user does not appear in the search results, they have not logged in to CodeMie yet.
Ask them to sign in first — their account will be available in the search after their first login.
:::

### Import Users via CSV

To add multiple users at once:

1. Click **Import Users** on the project detail page.
2. In the **Import Users to project** dialog, upload a CSV file by clicking
   **Upload or drop file**, or drag and drop a file onto the upload area.

   Use the **Download template** link to get a correctly formatted file.

3. Click **Import**.

![Import Users to Project dialog](./images/import-users.png)

:::info CSV format
The file must have two columns:

| Column  | Required | Values                    |
| ------- | -------- | ------------------------- |
| `email` | Yes      | User's email address      |
| `role`  | Yes      | `project_admin` or `user` |

Example:

```csv
email,role
example@domain.com,project_admin
example2@domain.com,user
```

Each row represents one user to be added to the project.
:::

### Change a Member's Role

In the **Project Members** table, use the **Role** dropdown next to a user's name to switch
their role between **User** and **Project Admin**. The change takes effect immediately.

### View a Member in Users Management

In the **Members** tab, select **Details** for a member to open the member's account in
[Users Management](./users.md#open-a-member-from-projects-management). The **Search** field contains
the member's email, and the selected member is highlighted in the results even when other users
have similar names or emails.

### Override Models for a Member

:::info Requires admin enablement
The **Override models** action is shown only to Platform Admins and Project Admins, and only when
the `features:userModelOverride` flag is enabled in `customer-config.yaml`.
:::

The models available to an individual project member can be overridden. The override applies only to
that member within the project and takes precedence over the project's
[model configuration](#model-configuration):

- It can **expand** access by enabling models that the project does not offer.
- It can **narrow** access by disabling models that the rest of the project can use.
- Models disabled at the platform level cannot be enabled by an override.
- When a member cannot use the model selected for an assistant or workflow, the platform falls back
  to the member's default model, then to the project default model, and finally to the platform
  default model.

Path: **Profile → Settings → Administration → Projects management → select a project → Members**

1. Click the **⋮ (Actions)** menu on the member's row and select **Override models**.

![Member actions menu with the Override models option](./images/member-override-models-menu.png)

2. In the **Model Override** dialog, use the checkboxes to enable or disable models for the member.
   The dialog opens with the member's current models selected, and the header checkbox toggles all
   models at once.
3. Select the member's default model in the **Default** column. Only an enabled model can be the
   default.

![Model Override dialog with enabled models and the default model selected](./images/member-model-override-dialog.png)

4. Click **Apply changes**. **Cancel** closes the dialog without saving.

Members with custom model settings are marked with a sparkle icon in the **Members** table. To list
only these members, set the **Model Settings** filter to **Custom**.

### Reset Member Models to Project Defaults

Resetting removes the member's override. The member then uses the project's model configuration and
the project default model again.

1. Click the **⋮ (Actions)** menu on the member's row and select **Override models**.
2. In the **Model Override** dialog, click **Reset to project settings** and confirm the prompt.
3. Click **Apply changes**.

The sparkle icon is removed from the member's row, and the member is no longer listed when the
**Model Settings** filter is set to **Custom**.

:::note
**Reset to project settings** is disabled for members without custom model settings. The reset is
saved only after **Apply changes** is clicked; **Cancel** keeps the existing override.
:::

### Set the Project as a Member's Default Project

:::info Requires Budget Management
The **Set project budget as default** action is part of [Budget Management](../budget-management/index.md) (Enterprise package). It is shown to Platform Admins and to Project Admins of the project, and only when budget management is enabled and the project has an assigned budget.
:::

The **default project** decides which project budget is charged for a member's usage that is not tied to a specific project. See [Default Project](./users.md#default-project) and [Default Project in Budget Management](../budget-management/index.md#default-project). Project Admins can make their own project the default for its members without access to **Users management**.

The action always applies to the project that is currently open. There is no project picker, so no other project can be selected as the default. The project's budget and its allocation are not changed; only the default project of the selected members changes.

Path: **Profile → Settings → Administration → Projects management → select a project → Members**

To set the default project for one member:

1. Click the **⋮ (Actions)** menu on the member's row and select **Set project budget as default**.

![Member actions menu with the Set project budget as default option](./images/member-set-default-project-menu.png)

2. The message _"Default project set for 1 user(s)"_ confirms the change.

To set the default project for several members at once:

1. Select the members with the checkboxes in the **Project Members** table.
2. Click **Bulk Actions** and select **Set project budget as default**.

![Bulk Actions menu with the Set project budget as default option](./images/bulk-actions-set-default-project.png)

3. The message _"Default project set for N user(s)"_ confirms the change, where `N` is the number of selected members, and the selection is cleared.

The project replaces each member's previous default project, which stays an ordinary membership with the same role. A member can have only one default project. The new default applies to the member's subsequent requests within about a minute, and spend already recorded is not moved.

Bulk updates are all-or-nothing. If any selected member cannot be updated, for example because the account is deactivated, an error message is shown, the selection is kept, and no member is changed. A single request accepts at most 100 members.

The action is repeatable: selecting it for a member whose default is already this project succeeds without any change.

If the **Set project budget as default** action is not in the menu, check the following:

| Cause                                                | Resolution                                                                                      |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| The project has no assigned budget                   | Assign a budget to the project. See [Project Budgets](../budget-management/project-budgets.md). |
| Budget management is not enabled on the deployment   | Ask the platform administrator to enable it.                                                    |
| The project is a personal project                    | Not supported; personal projects cannot be set as a default through project administration.     |
| The user is a Maintainer-only user or a plain member | Only Platform Admins and Project Admins of the project see the action.                          |
| The budgets list has not finished loading            | Reload the page.                                                                                |

### Remove a Member

1. In the **Project Members** table, click the **Unassign** button (or the action icon) next
   to the member you want to remove.
2. Confirm the action in the **Unassign User?** dialog by clicking **Unassign**.

![Unassign User confirmation dialog](./images/unassign-user.png)

The user is removed from the project immediately. Their account is not deleted — they simply
lose access to this project.

If this project was the user's default project, it stops being charged for the user's usage and
a new default is determined automatically. See
[Default Project](./users.md#default-project).

## Model Configuration

:::info Requires admin enablement
The **Models** tab is only visible when the `features:projectModelOverride` flag is enabled in
`customer-config.yaml`. See [Customer Feature Configuration](../../admin/configuration/codemie/customer-feature-configuration.md#project-model-override) for
how to enable it. The **Models** tab is not shown on personal projects.
:::

The **Models** tab on the project detail page lets Project Admins and Platform Admins control
which LLM models are available within a project and set a project-level default model. The
configuration applies to all chats, assistants, and workflows that belong to the project —
including shared assistants, marketplace assistants, and workflows shared across projects.

Models can also be overridden for an individual member of the project. See
[Override Models for a Member](#override-models-for-a-member).

**How model availability works:**

- By default, every project has access to the full platform model catalog. Narrowing is
  opt-in — no existing project loses access when the feature is enabled.
- Model configuration works as an **exclusion set**: models are deselected to rule them out.
  Any model newly added to the platform catalog becomes available to all projects automatically,
  without re-opening project settings.
- Once a project has a custom model configuration, that configuration **replaces** the global
  defaults entirely — it does not merge with them.
- A mandatory **Project default model** must be selected from the allowed models when saving
  a custom configuration.
- When an assistant or workflow in the project is configured to use a model that has since been
  ruled out, it silently falls back to the project's default model at runtime, without error.
- When starting a chat from the sidebar without a project-specific context, the model selector
  shows the global model list rather than a single project's restricted list.

:::info LiteLLM enforcement
When [LiteLLM Proxy](../../admin/deployment/extensions/litellm-proxy/index.md) is deployed,
model restrictions are enforced at the API level: the project's per-category virtual keys are
regenerated with the updated allow-list on each save, so narrowing takes effect on the next
request without any restart or redeploy.
:::

### Access

Path: **Profile → Settings → Administration → Projects Management → select a project → Models**

The **Models** tab is accessible to users with the **Project Admin** role within the project,
and to **Platform Admins** across all projects.

![Models tab — model configuration table with default model selector, search filters, and per-model checkboxes](./images/project-models-tab.png)

### Project Default Model

At the top of the **Models** tab, the **Project default model** selector sets the model
pre-selected when members open a new chat or create an assistant in the project. Only models
currently enabled in the project's configuration appear in this dropdown.

Selecting a default model is required when saving a custom model configuration. If a **Premium**
model is selected as the default, a note appears indicating the model incurs additional usage
charges with a link to the models catalog.

### Model Configuration Table

Below the default model selector, the model configuration table lists all platform models
available for selection, including **routing models** (auto-routing profiles such as "Claude
Router Standard v1"). The routing Premium option is filtered out automatically when no premium
models are enabled for the project.

| Column                          | Description                                          |
| ------------------------------- | ---------------------------------------------------- |
| **Checkbox**                    | Enables or disables the model for the project        |
| **Model**                       | Model name; a **Premium** badge marks premium models |
| **Provider**                    | Cloud provider (e.g., Azure OpenAI, Anthropic)       |
| **Capabilities**                | Supported capabilities (`multimodal`, `tools`)       |
| **Cost / 1M tokens (IN / OUT)** | Per-million-token cost for input and output          |

Use the **Search models** field, the **Provider** dropdown, and the **Premium only** or
**Selected only** checkboxes to filter the list. The header checkbox toggles all currently
visible rows on or off.

:::note At least one chat model required
At least one chat model must remain enabled. Attempting to save with all chat models disabled
is rejected with a validation message.
:::

Models that have been removed from the platform catalog appear as **no longer available** in
the configuration table. They remain in the list for visibility but cannot be re-enabled, and
are not offered in the model selector for members.

### Applying and Resetting Changes

After making changes, click **Apply changes** to save the configuration. If navigation away from
the **Models** tab is attempted with unsaved changes, a dialog prompts to apply the changes,
discard them, or stay on the page.

To restore the project to the platform-wide defaults, click **Reset to global settings**. This
stages the global defaults in the form without saving immediately — click **Apply changes** to
confirm the reset. This button is disabled when no project-specific configuration is active.

The counter next to **Model configuration** shows how many models are currently enabled out of
the total available (for example, `12 of 18 models available`).

### Overview Tab — Models and Usage

When the feature is enabled, the project **Overview** tab gains a **Models and usage** section
showing a real-time summary of the project's model configuration:

| Indicator              | Description                                                                  |
| ---------------------- | ---------------------------------------------------------------------------- |
| **Model availability** | Number of enabled models out of the full catalog (e.g., "12 of 18 models")   |
| **Automatic routing**  | Whether routing models (auto-routing profiles) are on or off for the project |
| **Premium models**     | "Visible" if at least one premium model is enabled; "Not visible" otherwise  |

A **Configure** link on the **Model availability** card navigates directly to the **Models** tab.

![Overview tab — Models and usage section showing model availability count, automatic routing status, and premium models visibility](./images/project-overview-models-usage.png)

## Audit Tab

The **Audit** tab of the project details page lists the recorded activity events of a single project, such as budget updates and role changes.

### Access

The **Audit** tab is shown when all of the following conditions are met:

- The project is not a personal project.
- The project has a project instance ID.
- The current user is a Platform Admin, a Maintainer, or a Project Admin of the project.

The tab is hidden for Auditors, regular users, and personal projects. Opening the Audit URL directly shows the message "This section is not available for personal projects." for a personal project, and "You do not have access to this section." in other cases.

### Audit Table

![Audit tab of a project with filters and event table](./images/project-audit-tab.png)

The table contains one row per recorded event and has the following columns:

| Column      | Description                                                                                                                                                          |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **When**    | Date and time of the event, with the date on the first line and the time on the second line. Sortable.                                                               |
| **Who**     | Name of the user who triggered the event, with the email below it. Shows the email alone if the name is absent, and `system` if neither is available.                |
| **Area**    | Category of the event.                                                                                                                                               |
| **Subject** | The affected entity: entity type and entity name, or `—` if the event has no subject.                                                                                |
| **Action**  | Action badge, for example **Budget updated**, **Role updated**, or **Project updated**. Events that affected several members also show a link to the member details. |
| **Values**  | Field-level changes of the event. See [Values Column](#values-column).                                                                                               |

The color of the **Action** badge depends on the event type: created and added events, deleted and removed events, and updated events use different colors, and any other event type uses a neutral badge. For events that affected several members, a link under the badge shows the number of members and failures and opens the member list. See [Actions That Affect Several Members](../budget-management/budget-audit-trail.md#actions-that-affect-several-members).

### Values Column

Each change is shown as the field name followed by the previous value, an arrow, and the new value. The previous value is highlighted in the danger color and the new value in the success color.

- For budget events, the cell starts with the **Sync status** line, which shows whether the enforcement provider applied the change. See [Sync Status](../budget-management/budget-audit-trail.md#sync-status).
- For project budget category events, the **Category** label with the category name below it, for example **Premium models**, is shown above the field changes and the additional details. Project budget group events and events of other areas have no **Category** line.
- Some fields are reported by name only, without the previous and the new value. For such a field the cell shows a single line instead of the previous value, the arrow, and the new value: **Description changed** for the `description` field, **Category allocation changed** for the `categories` field of a project budget group, and **Notification owner email changed** for the `notification_owner_email` field of a budget or a project budget group. If the event does record a value for the field, it is shown as a regular change.
- For any other field, if the previous or the new value was not recorded for an event, `Unavailable` is shown in its place. The recorded values are never reconstructed. A value that was recorded as empty is shown as `—`.
- Below the field changes, or on their own if the event has no field changes, the cell lists additional event details as a label and value pair:
  - **Domain**, only if it differs from the **Area** of the event.
  - Other recorded attributes of the event, for example **Project role** and **Is project admin**. Which attributes are listed depends on the event type.
- Technical attributes, such as the correlation ID and the currency, are not shown.
- If the event has no values to show, the cell contains `—`.

A limited number of rows is visible by default. When more rows exist, the **+N more** button expands the list, and **Show less** collapses it again.

### Filters, Sorting, and Pagination

The following filters are located above the table:

| Filter             | Description                                                                                                  |
| ------------------ | ------------------------------------------------------------------------------------------------------------ |
| **Area**           | Multi-select of event categories. The placeholder is `Any area`.                                             |
| **Action**         | Multi-select of actions. The placeholder is `Any action`.                                                    |
| **Actor**          | Selector of the user who triggered the event. The placeholder is `Anyone`.                                   |
| **From**           | Start date and time of the period.                                                                           |
| **To**             | End date and time of the period.                                                                             |
| **Divergent only** | Checkbox. Shows only the actions where the sync to the enforcement provider failed or its result is unknown. |

Filters are combined. Filtering, sorting, and pagination are processed on the server. Every filter change returns the table to the first page. The **Clear filters** button appears when at least one filter is set, and resets all filters and the sort order.

Clicking the **When** header toggles the sort order between newest first (default) and oldest first.

The pagination bar below the table shows the total number of items and allows switching between pages. The page size is selectable: 10, 20, 50 (default), or 100 items.

### Empty, Loading, and Error States

| State                 | What is shown                                                                                               |
| --------------------- | ----------------------------------------------------------------------------------------------------------- |
| Loading               | The table shows its loading indicator.                                                                      |
| No events, no filters | A message that no audit events have been recorded for the project.                                          |
| No events, filtered   | "No audit events match the selected filters." Use **Clear filters** to reset the filters.                   |
| Recording disabled    | "Activity recording is disabled for this project." The table is not displayed.                              |
| Error                 | The error message with a **Retry** button, which reloads the filter options and the current page of events. |
