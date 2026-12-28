# Why do daily unique users not add up to the total for a hosted application?

Each person is counted once per bucket and once for the whole period. A person who opens the application on three days counts as one in each of the three days and as one in the period total, so the daily or weekly unique users are always equal to or higher than the period total when added together.

Opens are different: they add up across days and weeks. Preview launches and failed launches are not counted.

## Sources

- [Usage Analytics of Hosted Applications](https://docs.codemie.ai/user-guide/applications/hosted-applications/usage-analytics)
