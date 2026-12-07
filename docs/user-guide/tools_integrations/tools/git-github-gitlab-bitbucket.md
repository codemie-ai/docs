---
id: git-github-gitlab-bitbucket
title: GitHub/GitLab/Bitbucket
sidebar_label: GitHub/GitLab/Bitbucket
pagination_prev: user-guide/tools_integrations/tools/git-overview
pagination_next: null
sidebar_position: 1
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# GitHub/GitLab/Bitbucket

AI/Run CodeMie assistants can work with Git repositories. Besides the Git tool itself, an assistant needs to know which repository to work on. It gets that from either an indexed Code data source attached to the assistant, or the repository URL and branch named in the assistant instructions. With the second option, no data source is needed. See [Choose Which Repository the Git Tools Use](#3-choose-which-repository-the-git-tools-use).

Integrating Version Control Systems allows assistants to navigate code repositories and perform various actions, whether it is simple code analysis or creating pull requests with code that solves the problem indicated in a Jira task. This integration is required when adding a code repository.

GitLab supports an additional **OAuth 2.0** authentication method alongside the classic Personal Access Token. With OAuth, an administrator configures the GitLab OAuth application once (shared `client_id` / `client_secret`), and each member authorizes under their own GitLab account. Tokens are per-user: calls run as the member who connected, so no one borrows another member's token. **The GitLab OAuth option requires the platform's GitLab OAuth feature to be enabled by an administrator.**

:::info GitLab OAuth availability
The **Use OAuth 2.0 sign-in** toggle is shown in the integration form only when the platform administrator has enabled it. If the toggle is not visible, the `GITLAB_OAUTH_ENABLED` flag is off. Contact the platform administrator to enable it. See the [OAuth Integration Setup](../../../admin/configuration/codemie/api-configuration.md#gitlab-oauth) admin guide.
:::

To integrate the Version Control System tool in AI/Run CodeMie, follow the steps below:

## 1. Prepare Credentials

:::note GitLab OAuth
If the GitLab OAuth 2.0 option is available and preferred, skip this step — no token needs to be prepared in advance. Proceed directly to step 2 and select the **Use OAuth 2.0 sign-in** option.
:::

<Tabs>
<TabItem value="github" label="GitHub" default>

GitHub supports two authentication methods. Choose the one that best fits your organization's security requirements.

### Option A: Personal Access Token (PAT)

Generate a Personal Access Token in your GitHub account with the following scopes:

- `repo`
- `repo:status`
- `repo_deployment`
- `public_repo`
- `repo:invite`
- `security_events`
- `project`
- `read:project`

:::note
Save the token value in a secure location. GitHub shows the token value only once after generation.
:::

### Option B: GitHub Application

GitHub Apps provide stronger security and finer-grained permissions compared to PATs. They authenticate as an installation rather than as a user, which is preferred for organizational use.

To use GitHub App authentication, you need:

1. **Create a GitHub App** in your GitHub organization or account:
   - Go to **Settings → Developer settings → GitHub Apps → New GitHub App**
   - Set the required repository permissions (Contents: Read & Write, Pull requests: Read & Write, Metadata: Read)
   - After creating the app, note the **App ID** shown on the app's settings page

2. **Generate a private key**:
   - On the GitHub App settings page, scroll to **Private keys**
   - Click **Generate a private key** — a `.pem` file will be downloaded
   - Open the file and copy its full contents (including the `-----BEGIN RSA PRIVATE KEY-----` header and footer)

3. **Install the GitHub App** on your organization or repository:
   - Go to **Settings → Developer settings → GitHub Apps → Edit → Install App**
   - Install it on the organization or specific repositories that CodeMie needs access to
   - After installation, note the **Installation ID** from the installation URL (e.g., `https://github.com/settings/installations/12345678`)

:::tip
The Installation ID is optional — if you leave it blank, CodeMie will auto-detect the first available installation for your App.
:::

</TabItem>
<TabItem value="gitlab" label="GitLab">

Generate a Personal Access Token in your GitLab account with the following scopes:

- `api`
- `read_api`
- `read_repository`
- `write_repository`

:::note
Save the token value in a secure location. GitLab shows the token value only once after generation.
:::

</TabItem>
<TabItem value="bitbucket" label="Bitbucket">

Generate an App Password in your Bitbucket account with the following permissions:

- `repository:read`
- `repository:write`
- `repo:status`
- `project:read`
- `project:write`
- `api:read`

</TabItem>
</Tabs>

## 2. Configure Integration in CodeMie

- In the AI/Run CodeMie main menu, click the **Integrations** button

![Integrations menu](./images/git-integrations-menu.png)

- Click **+ New Integration** and select the **Scope**: **User** or **Project** (Project is only for applications-admin, for that create request in support)

![Create integration](./images/git-create-integration.png)

- Set **Credential Type** to **Git**, enter an **Alias**, and set the **URL** to the GitLab instance URL or Git host (e.g., `https://gitlab.example.com` for self-hosted GitLab, or `https://github.com` for GitHub)

- Select the **Authentication Type**:

<Tabs>
<TabItem value="pat" label="Personal Access Token" default>

Select **Personal Access Token** from the **Authentication Type** dropdown and fill in:

| Field          | Description                                                                                          |
| -------------- | ---------------------------------------------------------------------------------------------------- |
| **Token Name** | The username or token label (e.g., `oauth2` for GitHub/GitLab, the Bitbucket username for Bitbucket) |
| **Token**      | The token value generated in step 1                                                                  |

![Integration credentials PAT](./images/git-credentials-form.png)

</TabItem>
<TabItem value="github-app" label="GitHub Application">

Select **GitHub Application** from the **Authentication Type** dropdown and fill in:

| Field                          | Description                                                                                       |
| ------------------------------ | ------------------------------------------------------------------------------------------------- |
| **GitHub App ID**              | The numeric App ID from your GitHub App settings page                                             |
| **GitHub App Private Key**     | The full contents of the `.pem` private key file, including the `-----BEGIN` and `-----END` lines |
| **GitHub App Installation ID** | The numeric installation ID (optional — auto-detected if left blank)                              |

![Integration credentials GitHub App](./images/git-github-app-credentials-form.png)

:::note
The private key is stored encrypted and displayed in masked format for security.
:::

</TabItem>
<TabItem value="gitlab-oauth" label="GitLab OAuth 2.0">

:::info Prerequisite
The GitLab OAuth 2.0 option is only available when the platform administrator has enabled it (the `GITLAB_OAUTH_ENABLED` flag). If the **Use OAuth 2.0 sign-in** toggle is not shown, contact the platform administrator.
:::

OAuth 2.0 integrations are **per-user**: the OAuth application credentials (`Client ID`, `Client Secret`, `Callback Base URL`, `GitLab Instance URL`) are entered in the integration form when creating the integration, and each member then connects under their own GitLab account. Calls to GitLab run as the individual member — no shared token.

**Steps:**

1. Enable the **Use OAuth 2.0 sign-in** toggle in the integration form. The form shows the OAuth application fields: **Client ID**, **Client Secret**, **Callback Base URL**, and **GitLab Instance URL**. Fill these in with the values from the GitLab OAuth application.

   :::note
   The **GitLab Instance URL** identifies which GitLab instance the OAuth application is
   registered on (e.g., `https://gitlab.com` or `https://gitlab.example.com`). The
   platform administrator must add every self-hosted instance to
   `GITLAB_OAUTH_ALLOWED_INSTANCE_URLS` — the backend rejects authorization for any
   instance not on the allowlist. If sign-in fails with an "instance not allowed" error,
   contact the platform administrator.
   :::

2. Click **Sign in with GitLab**. A browser popup opens the GitLab authorization page.

3. Log in to GitLab and grant the requested permissions. The popup closes automatically on success.

4. The form shows a confirmation that the account is connected.

5. Click **Save** to create the integration.

:::note
A successful sign-in is required before the integration can be saved. The save button remains disabled until the OAuth connection is completed.
:::

</TabItem>
</Tabs>

- Click **Save** to create the integration

:::note
When the Git tools work on an indexed Code data source, the project name for the integration must match the project of the indexed repository.
:::

That's it. The Git tools can now work with repositories on that host.

## 2a. Connect from Chat (GitLab OAuth only)

When a run first uses a Git integration with GitLab OAuth that a member has not yet connected, the chat displays a **"Connect your GitLab account"** prompt with a **Sign in** button.

To connect:

1. Click **Sign in** in the chat prompt. The GitLab authorization popup opens.
2. Log in and grant the requested permissions. The popup closes on success.
3. Resend the message that triggered the prompt. The run retries with the newly connected account.

:::info
This in-chat connect gate appears only for GitLab OAuth integrations. Members using a Personal Access Token integration do not see this prompt.
:::

## 3. Choose Which Repository the Git Tools Use

In the assistant form, add the **Git** toolkit under **Tools configuration** and select the tools the assistant needs. The repository the tools work on depends on whether the assistant also has a **Code** data source.

### Without a Code data source

Name the repository URL and the branch in the assistant instructions, for example:

```text
Work on the repository https://github.com/org/repo. Use the branch develop, and open pull requests into main.
```

The assistant passes the repository URL on every Git tool call, and the branch where one is needed:

- Tools that work on a branch, such as reading, creating, updating or deleting files, use the **branch** named in the call. When no branch is given, they use the branch last created or switched to in the same repository.
- **Create branch** starts from the repository's default branch when no start branch is given. **Create pull request** takes the source branch and merges into the repository's default branch when no **base branch** is given.
- File changes are never written to the default branch implicitly.
- Tools that do not work on a branch, such as listing branches or reading pull request changes, take only the repository URL.

If the repository URL is missing, or a file tool gets no branch and none was created or switched to earlier, the tool returns an error asking for it from the assistant instructions instead of guessing.

The credentials come from the Git integration selected on the Git toolkit:

| Git integration selected on the Git toolkit or its tools | Repositories the tools can use                                                                                                                                                     |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| One integration                                          | Only repositories on that integration's host. A URL on any other host is rejected before the integration's token is used.                                                          |
| None                                                     | None. No Git tools are available. When you save the assistant, the Git tools are listed as needing an integration that is not configured. Select a Git integration on the toolkit. |
| Different integrations on the toolkit and its tools      | None. No Git tools are available. Select a single Git integration.                                                                                                                 |

:::note

- Repository URLs must use the same scheme and host as the integration URL (normally `https`) and must not contain credentials.
- This mode supports GitHub, GitLab, and Bitbucket. **Azure DevOps Repos** still needs a Code data source. See [Azure DevOps](./git-azuredevops.md).
- On GitHub, creating and deleting files on the default branch is refused, but updating files is not. Use the provider's protected-branch settings on GitHub, GitLab and Bitbucket to restrict writes to the default branch.

:::

### With a Code data source

The Git tools work on the indexed repository of the attached Code data source, and do not take a repository URL. This does not change when a Git integration is also selected on the Git toolkit.
