---
id: webhook
title: Webhook
sidebar_label: Webhook
pagination_prev: user-guide/tools_integrations/tools/overview
pagination_next: null
sidebar_position: 10
---

# Webhook

AI/Run CodeMie assistants and Workflows can be triggered using webhooks. It means that all the tools that support sending webhooks can be integrated with AI/Run CodeMie. Below is a list of some examples where webhooks can be beneficial:

1. You need to automatically trigger code review assistant when developers create pull requests.
2. You need to send some real-time notifications via workflow when issues are created, updated, or resolved in Jira.
3. You need to trigger a customer support assistant when a new support ticket is created in your help desk system.

:::warning Access Required
This functionality is only available to users with the [isAdmin](/user-guide/getting-started/glossary.md#jwt-attributes) role or [Project Admin](/user-guide/getting-started/glossary#project-admin) permissions. Platform Administrators and Project Admins have full access to create and manage Webhook integrations.
:::

## 1. Create Resource to Trigger

1.1. Create an assistant you want to react to webhooks.

1.2. In the My Assistants list, click the assistant name copy **ASSISTANT ID** and **ACCESS LINKS**:

![Assistant ID](./images/image86.png)

## 2. Create Webhook Integration

2.1. Navigate to **Integrations**, click **+ New Integration**, and select **Scope: Project**.

2.2. On the **New Integration** page, fill in the fields to create a webhook:

- **Project**: Select the project where the webhook will be created.
- **Credential Type**: Select **Webhook**.
- **Alias**: Specify the integration name for easy identification.

### Authentication

- **Webhook ID**: Unique identifier for the webhook. This ID is used in the webhook's full URL and allows external apps like GitHub/GitLab to receive events. Full URL format: `https://codemie.lab.epam.com/code-assistant-api/v1/webhooks/{webhook-id}`
- **Is Enabled**: Check this toggle to activate the webhook. If disabled, the webhook won't process incoming requests.
- **Secure Header Name (optional)**: Optional field for custom header-based authentication. Specify a header name (e.g., `X-Secure-Header`) that the webhook will check.
- **Secure Header Value to check (optional)**: Optional field. Enter the expected value for the secure header specified above.
- **Require SHA-256 Signature**: Toggle to enable SHA-256 signature verification for incoming webhook requests. When enabled, requests must include a valid signature.
- **GitHub Webhook Secret (optional)**: Optional field for GitHub webhook signature verification. Enter the secret token configured in your GitHub webhook settings to validate incoming GitHub events.
- **GitHub Event Filter (optional)**: Optional field. Specify comma-separated GitHub event types to filter (e.g., `pull_request,push`). Only events matching these types will trigger the webhook.
- **GitHub JSON Path Filter (optional)**: Optional field for filtering GitHub events by payload content. Enter a JSONPath expression to match specific fields inside the webhook payload — evaluated after the event type filter, so only events that pass the event type check are tested against this expression. Two syntax forms are supported:
  - **Existence check** (plain path): `$.pull_request.draft` — matches if the field is present in the payload, regardless of its value.
  - **Value comparison** (filter predicate): `$[?(@.pull_request.draft==false)]` — matches if the field equals the specified value.

:::warning Common JSONPath mistake
A nested predicate only matches when it filters an **array** field — for example, `$.pull_request.labels[?(@.name=='bug')]` matches pull requests that have a label named `bug`. Applying the same syntax to a non-array (object) field, such as `$.pull_request[?(@.draft==false)]`, **never matches**. For object fields, use a root-level filter expression instead: `$[?(@.pull_request.draft==false)]`.
:::

:::warning GitHub Webhook Secret required
A GitHub JSON Path Filter can only be saved when **GitHub Webhook Secret** is also configured. Saving a JSON Path Filter without a webhook secret returns a validation error. The filter is evaluated only on signature-verified requests — without a configured secret, no verification occurs and the filter would never run.
:::

:::warning Important note
Make sure the **Is Enabled** toggle is turned ON. If disabled, the webhook will not process any incoming requests and will not trigger the associated resource.
:::

### Resource Configuration

- **Resource Type**: Choose the resource to be triggered when receiving the webhook (Assistant, Workflow, or Datasource).
- **Resource ID**: Enter the ID of the Assistant/Workflow/Datasource copied from step 1.2.

:::warning Datasource Type Restrictions
Not all datasource types support webhook triggering. The following datasource types **cannot** be used as a webhook trigger target:

- **File**
- **SharePoint**

If a datasource of one of these types is entered in the **Resource ID** field, the system displays a validation error and prevents saving the integration. Selecting a supported datasource type clears the error and allows the configuration to be saved.
:::

![Webhook integration form](./images/webhook-integration-form.png)

## 3. Copy Webhook URL

3.1. Copy the webhook URL to further paste it in the webhook settings. The URL is displayed in the Authentication section:

![Webhook URL](./images/webhook-url-copy.png)

## 4. Configure Webhook in External Tool

4.1. Navigate to the tool where you want to create a webhook. In our example, we will use Gitlab version control system to create a webhook for a Git repository:

![Gitlab webhook](./images/image31.png)

In the URL field, paste the Webhook URL you copied while creating the webhook integration in AI/Run CodeMie. Specify the trigger events and save the changes. In our case, we set the comment event trigger only. You can also enable additional settings, such as SSL Verification. But note that they require additional efforts to set up. In Gitlab, you can verify that webhook works properly by clicking the test button:

![Test webhook](./images/image91.png)

## 5. Test Webhook

5.1. To test that webhook, we will create a merge request and put a comment into it:

![Test merge request](./images/image30.png)

5.2. In the AI/Run CodeMie chat history, a new chat appears with a system message.
