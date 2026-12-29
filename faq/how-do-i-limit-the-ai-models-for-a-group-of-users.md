# How do I limit the AI models for a group of users?

Use a cohort, a group of users with a shared list of allowed models. Cohorts are off by default and
are enabled with the `features:cohortsEnabled` component in `customer-config.yaml`.

A user with the global `admin` role opens **Settings → Administration → Cohorts management** and:

1. Opens a predefined cohort (for example, a country or a job title), or clicks **New cohort** and selects users.
2. Opens the **Models** tab and clicks **Assign models**.
3. Selects the allowed models and the **Cohort default model**, and clicks **Save**.

In a project with its own model list, the project list decides instead of the cohort. A user in
several cohorts may use only the models allowed in all of them.

## Sources

- [Cohorts Management](https://docs.codemie.ai/user-guide/project-user-management/cohorts)
- [Customer Feature Configuration](https://docs.codemie.ai/admin/configuration/codemie/customer-feature-configuration#cohorts)
