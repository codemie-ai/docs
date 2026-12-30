# How do I stop CodeMie from storing prompts in AI Attribution for a project?

A global Admin or Maintainer turns on prompt sanitization for the project. Open
**Settings → Administration → Projects management**, select the project, click **Edit Project**,
make sure **Enable AI Attribution** is on, turn on **Disable prompt storage** and click
**Save**. The setting is not available for personal projects, and the deployment must have
`CLI_ANALYTICS_LOG_HMAC_KEY` set before it is turned on.

The switch is shown only when the `features:cliAnalyticsHidePrompts` component is enabled in
`customer-config.yaml`. It is disabled by default. While it is disabled, nothing is sanitized, even
for a project that had the switch on before.

With it on, CodeMie keeps only command and skill names, ticket keys and MR/PR references from
prompts, and replaces all other prompt text, tool input and output, file paths, error messages and
branch names without a ticket key before storage. For example, `/review-pr !456 check the auth
changes` is stored as `/review-pr !456 · Put review-pr on the job`, and a prompt with no command or
reference is stored as `Chatted with the agent`. Costs, tokens, models and tools are kept, so the
dashboard still works.

Only data received after the setting is turned on is affected. Sessions in a repository registered
to the project are sanitized even when they are stored under another project. To keep prompt text
on the developer's machine as well, combine it with CLI analytics privacy in `codemie setup`.

## Sources

- [Prompt Sanitization: Hide Prompts in AI Attribution](https://docs.codemie.ai/user-guide/analytics/prompt-sanitization)
- [Analytics Privacy: Hide Prompts in Analytics](https://docs.codemie.ai/user-guide/codemie-cli/analytics-privacy)
