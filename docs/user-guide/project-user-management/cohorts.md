---
id: cohorts
title: Cohorts Management
sidebar_label: Cohorts
sidebar_position: 4
pagination_prev: user-guide/project-user-management/index
pagination_next: null
description: Group users into cohorts in AI/Run CodeMie and limit the AI models each group may use. Create, edit, and delete cohorts, assign models, and see how cohort limits work together with project models.
---

# Cohorts Management

A cohort is a group of users with a shared list of allowed AI models. Cohorts limit models by who the user is, for example by country, job title, or a hand-picked list, instead of by project.

Typical uses:

- Give premium models only to the groups that need them.
- Try a new model with a pilot group first.
- Set one model list for users who work across many projects.

Users who are not in a cohort with assigned models see no change.

:::info Admin configuration required
Cohorts are off by default. The **Cohorts management** page appears after the `features:cohortsEnabled` component is enabled. See [Cohorts](../../admin/configuration/codemie/customer-feature-configuration.md#cohorts) in Customer Feature Configuration.
:::

## Access

Path: **Profile → Settings → Administration → Cohorts management**

The page is visible only to users with the global `admin` role. Maintainers without that role, Auditors, and Project Admins do not see it.

## Predefined and Custom Cohorts

|                              | Predefined                                                                                                   | Custom                                                    |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------- |
| **Created by**               | The platform, one for each country, job title, primary skill, and job title group found in user profile data | An administrator                                          |
| **Members**                  | Everyone whose profile has that value                                                                        | A fixed list, chosen when the cohort is created or edited |
| **Changes in user profiles** | Members join and leave automatically                                                                         | No effect. Members change only when the cohort is edited  |
| **Models**                   | Can be assigned and cleared                                                                                  | Can be assigned and cleared                               |
| **Edit and delete**          | Not available                                                                                                | Available                                                 |

:::note Without user profile data
Predefined cohorts and the attribute filters need user profile data (country, job title, primary skill, job title group) in the platform database. Without it, there are no predefined cohorts and the filters are empty. Custom cohorts still work: users are found by search and selected one by one or page by page. Models and limits work the same way.
:::

## Cohorts List

The list shows predefined and custom cohorts together, sorted by name.

![Cohorts list with predefined and custom cohorts and the actions menu of a custom cohort](./images/cohorts-list.png)

| Column                                                             | Description                                                                                                                                                                           |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Name**                                                           | Cohort name. Click it to open the [cohort page](#cohort-page)                                                                                                                         |
| **Status**                                                         | **Creating** or **Failed** with the reason. Empty for cohorts that are ready                                                                                                          |
| **Type**                                                           | **Predefined** or **Custom**                                                                                                                                                          |
| **Country**, **Job title**, **Primary skill**, **Job title group** | The value all members share. **Mixed** means that the members have different values, or that some have none; hover over it to see the values. A dash means that no member has a value |
| **Members**                                                        | Number of members                                                                                                                                                                     |
| **Models**                                                         | Number of allowed models, with their names on hover, or **No restriction**                                                                                                            |
| **Actions**                                                        | **View**, **Edit Cohort**, **Assign models**, and **Delete cohort**. Predefined cohorts have only **View** and **Assign models**                                                      |

Use **Search** to find a cohort by name, and the **Type**, **Country**, **Job title**, **Primary skill**, and **Job title group** filters to narrow the list. An attribute filter finds only cohorts whose members all share the selected value, so cohorts with **Mixed** in that column are left out. **Clear All** resets the search and the filters.

## Create a Custom Cohort

1. Click **New cohort**.
2. Enter a **Cohort name**. The name must be unique, regardless of letter case, and must not match the name of a predefined cohort.
3. Find users with **Search** (name or email) and the **Country**, **Job title**, and **Primary skill** filters. Several values in one filter match users with any of them. Several filters together match only users who meet all of them.
4. Select users in one of these ways:
   - Select the checkbox of each user.
   - Select the checkbox in the table header to select the whole page.
   - Select everyone who matches the filters with [**Select all N users**](#select-all-matching-users).
5. Click **Create (N)**, where N is the number of selected users.

![New cohort form with a primary skill filter, one page of users selected, and the Select all 63 users option](./images/cohort-create.png)

The table lists active internal users. External and deactivated users are not offered. Users selected one by one or page by page stay selected when the page, the search, or the filters change.

One cohort can have up to 10,000 members by default. An administrator can change the limit with [`COHORT_MAX_SELECTION`](../../admin/configuration/codemie/api-configuration.md#cohorts).

### Select All Matching Users

**Select all N users** appears when at least one filter is set, the search is empty, and every user on the current page is selected.

To leave out some of these users, clear their checkboxes after clicking **Select all N users**. Changing a filter or typing in **Search** cancels **Select all N users**.

### Creation Statuses

Members are added in the background. A notification is shown when the cohort is ready. A cohort that is still being created after 15 minutes is marked as failed. The time is set with [`COHORT_CREATION_TIMEOUT_MINUTES`](../../admin/configuration/codemie/api-configuration.md#cohorts).

| Status       | Meaning                                                                                                                         |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| **Creating** | Members are being added. The cohort has no effect yet and cannot be edited                                                      |
| Ready        | The cohort is complete. The **Status** column is empty                                                                          |
| **Failed**   | Creation did not finish. The cohort has no members and no effect. It cannot be edited or retried: delete it and create it again |

## Cohort Page

Click a cohort name, or select **View** in the actions menu, to open the cohort page.

![Overview tab of a custom cohort with its details and the rules summary](./images/cohort-overview.png)

| Tab          | Content                                                                                          |
| ------------ | ------------------------------------------------------------------------------------------------ |
| **Overview** | Name, type, ID, number of members, shared attributes, allowed models, and a summary of the rules |
| **Members**  | Members with country and job title. **Search** finds a member by name or email                   |
| **Models**   | Allowed models and the cohort default model                                                      |

## Assign Models

A cohort limits its members only after models are assigned to it.

1. Open the **Models** tab of the cohort and click **Assign models**, or **Edit** if models are already assigned. **Assign models** in the actions menu of the list opens the same settings in a dialog.
2. Select the models that members may use. The checkbox in the table header selects or clears all models currently shown.
3. Select the **Cohort default model**. It must be one of the selected models and be available in web chat.
4. Click **Save**.

![Models tab in edit mode with three allowed models and the cohort default model](./images/cohort-models.png)

The new list applies from each member's next request.

- The list names the allowed models. A model added to the platform later is not allowed until it is selected here.
- Models disabled on the platform are not shown. See [Global Model Management](../../admin/configuration/codemie/global-model-management.md).
- A router works for the cohort only when the router itself and every model it calls, including its classifier model, are selected.
- The cohort default model is used only when the platform default model is not allowed for the member. See [When a Model Is Not Allowed](#when-a-model-is-not-allowed).

### Clear Models

On the **Models** tab, click **Clear** and confirm. The cohort keeps its members but no longer limits them.

When the last user with a certain country, job title, primary skill, or job title group is gone, the predefined cohort disappears but its assigned models are kept. The list then shows the message _"These model assignments no longer match any cohort."_ Click **Clear** next to an assignment to remove it. An assignment that is not removed applies again when a user with that value appears.

## Edit a Custom Cohort

1. Click **Edit Cohort** on the cohort page or in the actions menu of the list.
2. Change the name, select users to add, and clear the checkboxes of members to remove. Current members are selected and listed first.
3. Check the counter above the table, for example **88 selected (3 added, 1 removed)**.
4. Click **Save**.

![Edit cohort form with three users added and one member removed](./images/cohort-edit.png)

- The filters used to create the cohort are not saved, so the form opens without filters.
- **Select all N users** adds everyone who matches the filters to the current members.
- Deactivated members stay in the cohort until they are removed here.
- The assigned models do not change, and the current limit applies until the changes are saved.
- Changes that two administrators save at the same time are both kept.

Added users are limited, and removed users are released, from their next request.

## Delete a Custom Cohort

1. In the actions menu of the cohort, select **Delete cohort**.
2. Click **Delete** in the confirmation dialog.

The members and the assigned models of the cohort are removed, and its limit ends with each member's next request. User accounts are not affected. Deletion cannot be undone.

## How Limits Work

### Which List Decides

For a member of a cohort with assigned models, a model is allowed only if it is available on the platform. Disabled models are never allowed. After that, the first of these lists that exists decides on its own:

1. **Personal override** — the user's [model override](./projects.md#override-models-for-a-member) in the project.
2. **Project models** — the project's [allowed models](./projects.md#model-configuration).
3. **Cohort** — the models of the user's cohorts.

The lists are not combined. A project can therefore allow a model that the cohort does not, and can block a model that the cohort allows.

| Situation                                                    | What decides                                        |
| ------------------------------------------------------------ | --------------------------------------------------- |
| Project where the user has a personal override               | The override                                        |
| Project with its own model list, no override                 | The project list                                    |
| Project with neither, or a personal project                  | The cohort                                          |
| Assistant or workflow published to the Marketplace           | The cohort, even if the user belongs to its project |
| Assistant or workflow of a project the user has no access to | The cohort                                          |
| Project assistant used inside a workflow                     | The list that decides in the workflow's project     |

Details to keep in mind:

- Project models and personal overrides count only while `features:projectModelOverride` and `features:userModelOverride` are enabled. When both are off, the cohort decides everywhere.
- Platform Admins and Maintainers have access to every project, so project models apply to them in all projects of the web application.
- Platform Admins and Maintainers who are cohort members are limited like other users. On configuration pages, such as the **Models** tab of a project, they still see all models.
- When a project list decides and all its models are disabled or removed, no model can be used in that project. A personal override in the same state is ignored.
- When a project list or an override decides, a router needs only to be on that list. The models it calls are not checked against the cohort.

:::warning Project models can go beyond the cohort
A cohort does not limit what Project Admins can allow in their projects. Where a model must not be used by anyone, disable it in [Global Model Management](../../admin/configuration/codemie/global-model-management.md).
:::

### Several Cohorts

A user in several cohorts may use only the models allowed in **every** one of them. Cohorts without assigned models are not counted.

| Cohort                | Allowed models |
| --------------------- | -------------- |
| Backend engineers     | Haiku, Sonnet  |
| Poland                | Sonnet, Opus   |
| Pilot group           | No restriction |
| **User in all three** | **Sonnet**     |

If the cohorts have no model in common, the user has no model wherever the cohort decides. A user can belong to up to four predefined cohorts, one for each attribute, so assigning models to cohorts of different attributes easily produces such overlaps.

### When a Model Is Not Allowed

Model selectors offer only the allowed models. A model that is already configured or named in a request is handled as follows:

| Where                                                                     | Result                                                   |
| ------------------------------------------------------------------------- | -------------------------------------------------------- |
| Chats, assistants, and workflows                                          | The run switches to an allowed model                     |
| Creating an assistant with a model that is not allowed                    | Refused with a message that names the allowed models     |
| CLI and API requests through the LLM proxy                                | The request switches to an allowed model                 |
| Proxy requests with the model in the URL or in form data                  | Refused with `403`, because the model cannot be replaced |
| Proxy requests with a compressed body or a body that is not a JSON object | Refused with `403`, because the model cannot be checked  |

The replacement is the first allowed model in this order:

- **The cohort decides:** platform default model, default models of the user's cohorts in order of cohort name, then the first allowed model in the platform catalog.
- **A project list or an override decides:** the default model of the override, the project default model, the platform default model, then the first allowed model in the platform catalog. The cohort default model is not used.

An assistant with tools switches only to a model that supports tools. If no allowed model fits, the run stops with an error.

### CLI and API Requests

- A request that names a project the user belongs to follows the lists of that project. A request without a project follows the lists of the user's [default project](./users.md#default-project). In a personal project, the cohort decides.
- The `/v1/models` endpoint lists only the models that the user may use.
- Fallback models named in the request body are removed, because they are not checked.
- Embedding models are not limited by cohorts.

### Calls Always Limited by the Cohort

Some calls use a model chosen by the platform or are not tied to a project. For these, the cohort decides even when the project has its own models:

- Generating chat names
- Summarizing long chat history with a separate model
- Generating assistants, skills, and workflows with AI
- Indexing data sources that use a chat model
- Generating images
- Reading images with a model other than the one the assistant runs on
- Running a tool directly, outside a chat or a workflow

If none of the user's cohort models can generate images, image generation is not available to the user.

## Error Messages

| Message                                             | Cause and action                                                                                        |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| "Model '…' is not allowed by your cohort"           | The model or router is not in the user's cohort list. The message lists the available models            |
| "Your cohorts' model lists have no model in common" | The user is in several cohorts without a shared model. Align the lists or remove the user from a cohort |
| "None of your cohort's models can be used"          | The assigned models are disabled, removed, or do not fit the request. Update the models of the cohort   |
| "Project '…' allows no models"                      | The project list decides, and it has no usable model. Update the project's **Models** tab               |
| "Model access could not be checked"                 | The lists could not be read. The request is refused with `503` and can be repeated                      |

## See Also

- [Cohorts configuration](../../admin/configuration/codemie/customer-feature-configuration.md#cohorts) — enabling the feature
- [Cohorts environment variables](../../admin/configuration/codemie/api-configuration.md#cohorts) — member limit and creation timeout
- [Model Configuration](./projects.md#model-configuration) — allowed models of a project
- [Override Models for a Member](./projects.md#override-models-for-a-member) — personal model lists in a project
- [Global Model Management](../../admin/configuration/codemie/global-model-management.md) — platform-wide model statuses and the default model
