# How do I schedule automatic reindexing for a Provider data source?

Provider data sources support the built-in scheduler. When creating or updating the data source, open the **Reindex Type** section, select a preset (hourly, daily, weekly, monthly) from the **Scheduler** dropdown, or choose **Custom cron expression**. Selecting **No schedule (manual only)** removes the schedule.

At each scheduled time, CodeMie sends a reindex request to the provider, which performs the indexing. Only one reindex per data source runs at a time, so a scheduled run is skipped if a reindex is already in progress. An invalid cron expression is rejected with a validation message.

Scheduled runs authenticate with their own OAuth2 client credentials. If the run fails with "No credential available for the scheduled provider call", an administrator must configure the `PROVIDER_SCHEDULER_TOKEN_URL`, `PROVIDER_SCHEDULER_CLIENT_ID` and `PROVIDER_SCHEDULER_CLIENT_SECRET` variables on the CodeMie API.

## Sources

- [Add and Index Provider Data Source](https://docs.codemie.ai/user-guide/data-source/datasources-types/add-provider-datasource)
- [CodeMie API Configuration Reference](https://docs.codemie.ai/admin/configuration/codemie/api-configuration)
