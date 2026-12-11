# Who can change read-only access or sharing of a SharePoint data source?

Only the data source owner, a project administrator or a platform administrator can change **Read-only**, **Shared with project** or the project of a SharePoint data source. Other users receive an access denied error.

For data sources that use **Sign in with Microsoft**, changing **Read-only** also requires a new Microsoft sign-in and **Save & Reindex**, because the access token is issued for a specific set of permissions. The edit form shows `Please sign in with Microsoft before saving` without a new sign-in, and `Use Save & Reindex to change read-only access.` after a plain **Save**. Requests sent directly to the API return `Changing read-only access needs a new Microsoft sign-in. Re-authenticate, then save.`

## Sources

- [Add and Index SharePoint Data Source](https://docs.codemie.ai/user-guide/data-source/datasources-types/add-sharepoint-data-source)
