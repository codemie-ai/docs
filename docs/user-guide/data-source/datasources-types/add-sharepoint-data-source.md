---
id: add-sharepoint-data-source
title: Add and Index SharePoint Data Source
sidebar_label: Add and Index SharePoint Data Source
pagination_prev: user-guide/data-source/datasources-types/add-provider-datasource
pagination_next: null
---

# Add and Index SharePoint Data Source

Index SharePoint pages, documents and lists, restrict the data source to read-only access, and share it with a project.

## Prerequisites

Authentication to SharePoint is configured per data source. One of the following is required:

- **Use Integration**: an existing SharePoint integration based on an Azure AD app registration (client ID, tenant ID and client secret). For setup details, see the [Integrations Overview](../../tools_integrations/integrations/index.md).
- **Sign in with Microsoft (CodeMie Project)**: sign-in through the Azure app of the CodeMie deployment. This option is displayed only if it was enabled by the administrator. See [SharePoint OAuth](../../../admin/configuration/codemie/api-configuration.md#sharepoint-oauth).
- **Sign in with Microsoft (Custom Project)**: sign-in through a custom Azure app registration. The **Azure Application (client) ID** is required, and the **Azure Directory (tenant) ID** is entered when the app registration is single-tenant.

## Create a SharePoint Data Source

1. Open **Data Sources** and click **+ Create Datasource**.
2. Select the **Project**, set **Shared with project** if required, and enter the **Name** and **Description**.
3. Select **SharePoint** as the data source type.
4. Fill in the SharePoint-specific fields:

| Field                     | Description                                                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **SharePoint Site URL**   | Required. Site to index, for example `https://yourtenant.sharepoint.com/sites/YourSite`.                                  |
| **Include Pages**         | Indexes site pages. Enabled by default.                                                                                   |
| **Include Documents**     | Indexes files in document libraries. Enabled by default.                                                                  |
| **Include Lists**         | Indexes list items. Enabled by default.                                                                                   |
| **Document Files Filter** | File extensions or names to include. An empty value indexes all documents.                                                |
| **Embeddings model**      | Model used to build the vector index.                                                                                     |
| **Read-only**             | Restricts the data source to read-only SharePoint access. Disabled by default. See [Read-Only Access](#read-only-access). |
| **Authentication Method** | **Use Integration**, **Sign in with Microsoft (CodeMie Project)** or **Sign in with Microsoft (Custom Project)**.         |

5. Complete authentication:
   - For **Use Integration**, select the integration in **Integration for SharePoint**.
   - For either Microsoft option, click **Sign in with Microsoft** and finish the sign-in in the browser window. The form shows **Signed in as** followed by the account name once the sign-in succeeds.
6. Click **Create**.

## Read-Only Access

The **Read-only** switch is disabled by default, so new SharePoint data sources are created with read/write access. Enabling the switch restricts the data source to read-only access. Indexing and retrieval work the same way in both modes. The mode controls what the sign-in is allowed to do in SharePoint.

How the restriction is enforced depends on the authentication method:

| Authentication method | Enforcement                                                                                                                                                                        |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Microsoft sign-in     | Read-only sign-in requests only read permissions (`Sites.Read.All`, `Files.Read.All`). The token cannot authorize changes to SharePoint files or lists.                            |
| Use Integration       | The setting is stored, but the permissions of the integration credentials are not changed. The details view marks this as **Read-only (not enforced by integration credentials)**. |

When the **Read-only** switch is changed, any Microsoft sign-in already completed in the form is discarded, because the token was issued for the previous mode. Signing in again is required before saving.

:::warning Token with write permissions
A read-only data source rejects a Microsoft token that grants write scopes, or whose scopes cannot be determined. Saving fails with `The data source is read-only but the access token grants write scopes`. Signing in again with read-only access, or disabling **Read-only**, resolves the error.
:::

:::info Administrator configuration
Read-only sign-in uses `SHAREPOINT_OAUTH_READ_ONLY_SCOPES`, and read/write sign-in uses `SHAREPOINT_OAUTH_SCOPES`. See [SharePoint OAuth](../../../admin/configuration/codemie/api-configuration.md#sharepoint-oauth).
:::

## Share with a Project

**Shared with project** is independent of **Read-only**. When enabled, all members of the selected project can see and use the data source. Users outside the project cannot access it. The switch can be set during creation or later on the edit page.

## View Access Mode and Sharing

Open a data source to view its details:

- The header shows **Shared with project: `<project name>`**, or **Not shared**.
- The **Access** row in the SharePoint properties shows one of the following values. Data sources created before the setting existed show **Read/write**.
  - **Read-only**: the read-only mode is confirmed as enforced.
  - **Read/write**: the data source is not restricted.
  - **Read-only (not enforced by integration credentials)**: the data source uses an integration, whose permissions are not changed.
  - **Read-only (not verified)**: the mode is stored, but enforcement could not be confirmed.

The **Shared** icon in the data source list shows only the sharing state. The access mode is shown in the details view.

## Change Access Mode or Sharing

Open the data source and click **Edit**. The **Read-only** and **Shared with project** switches can be changed, and the project can be moved.

- Only the data source owner, a project administrator or a platform administrator can change **Read-only**, **Shared with project** or the project. Other users receive `Only the owner, a project admin or a platform admin can change read_only, project_space_visible or the project of a data source.`
- For Microsoft sign-in, changing **Read-only** requires a new sign-in and must be applied with **Save & Reindex**, which installs the new token. The edit form blocks both mistakes before saving: without a new sign-in it shows `Please sign in with Microsoft before saving`, and a plain **Save** shows `Use Save & Reindex to change read-only access.` next to the switch. Requests sent directly to the API return `Changing read-only access needs a new Microsoft sign-in. Re-authenticate, then save.` or `Changing read-only access is applied by Save & Reindex, which installs the new Microsoft sign-in.`
- Reindexing a Microsoft-authenticated data source asks for re-authentication. The sign-in uses the scopes that match the current **Read-only** setting.
