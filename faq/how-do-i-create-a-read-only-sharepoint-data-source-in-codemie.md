# How do I create a read-only SharePoint data source in CodeMie?

To create a read-only SharePoint data source:

1. Navigate to **Data Sources** and click **+ Create Datasource**.
2. Select the **Project**, enter the **Name**, and select **SharePoint** as the data source type.
3. Enter the **SharePoint Site URL** and choose the content to index (pages, documents, lists).
4. Enable the **Read-only** switch. It is disabled by default, so a data source is created with read/write access unless the switch is turned on.
5. Select an **Authentication Method**. For **Sign in with Microsoft**, click the button and complete the sign-in. A read-only sign-in requests only read permissions.
6. Enable **Shared with project** to make the data source available to project members, then click **Create**.

With **Use Integration** authentication, the setting is stored but the permissions of the integration credentials are not changed. The details view shows **Read-only (not enforced by integration credentials)** in that case.

## Sources

- [Add and Index SharePoint Data Source](https://docs.codemie.ai/user-guide/data-source/datasources-types/add-sharepoint-data-source)
