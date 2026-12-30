# How do I hide prompts and project details in CodeMie CLI analytics?

Turn on analytics privacy (prompt reduction). Run `codemie setup` and, at the last step,
**Analytics privacy**, answer "Hide prompts in analytics?" with **On for all projects** or
**On for this project only**. The project choice is saved in `.codemie/codemie-cli.config.json`
and can be committed to apply it to the whole team. The same setting is the
`analytics.promptReduction` key in the global or project `codemie-cli.config.json`.

With reduction on, analytics keeps only command, skill and agent names, ticket and MR numbers,
the repository name and metrics. Prompt text, tool input and output, file paths, session titles
and branch names are replaced by `REDACTED:<FIELD>` placeholders. A prompt keeps its command and
references followed by a readable phrase: `/review-pr !456 check auth` is sent as
`/review-pr !456 · Put review-pr on the job`, and a prompt with no command or reference is sent as
`Chatted with the agent`.

Reduction covers every analytics route, including `codemie analytics sync`. It does not change
conversation history in CodeMie chat or analytics collected before it was turned on. The local
report can still be viewed in full with `codemie analytics --unreduced`.

To enforce the same rules for a whole project, regardless of each developer's setting, an
administrator can turn on prompt sanitization in the project settings.

## Sources

- [Analytics Privacy: Hide Prompts in Analytics](https://docs.codemie.ai/user-guide/codemie-cli/analytics-privacy)
- [Enable AI Analytics](https://docs.codemie.ai/user-guide/codemie-cli/enable-analytics)
- [Prompt Sanitization: Hide Prompts in AI Attribution](https://docs.codemie.ai/user-guide/analytics/prompt-sanitization)
