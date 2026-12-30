---
id: prompt-sanitization
title: 'Prompt Sanitization: Hide Prompts in AI Attribution'
sidebar_label: Prompt Sanitization
sidebar_position: 3
description: Turn on prompt sanitization for a project so that CodeMie stores only command and skill names, ticket keys and MR/PR references from developers' prompts in AI Attribution, and replaces all other content before storage.
pagination_prev: user-guide/analytics/analytics-overview
pagination_next: null
---

# Prompt Sanitization: Hide Prompts in AI Attribution

By default, [AI Attribution](./ai-attribution.md) stores the CLI analytics of a session as it is
received: the text of each prompt, tool input and output, file paths, error messages and branch
names. Some projects have rules that forbid storing this content outside the developer's machine.

**Prompt sanitization** is a per-project setting for these projects. With it on, CodeMie keeps only
the work signal from each session: which command or skill ran, on which ticket and merge or pull
request, with which model and tools, and what it cost. Every other piece of content is replaced
before it is written to the analytics database.

The setting is off by default. With it off, AI Attribution data is stored as received. In the project
settings the switch is named **Disable prompt storage**. It is available only after the feature is
[enabled for the deployment](#enable-the-feature-for-the-deployment).

## How it relates to CLI analytics privacy

CodeMie CLI has its own opt-in, [Analytics Privacy](../codemie-cli/analytics-privacy.md), which
applies the same rules on the developer's machine. The two settings complement each other:

|                         | CLI analytics privacy                                      | Project prompt sanitization                                           |
| ----------------------- | ---------------------------------------------------------- | --------------------------------------------------------------------- |
| Turned on by            | A developer, or a repository, with `codemie setup`         | A global Admin or Maintainer, in the project settings                 |
| Where content is hidden | On the developer's machine, before analytics is sent       | On the CodeMie server, before analytics is stored                     |
| Covers                  | Every analytics route of the machine, the local report too | AI Attribution data of the project and of its registered repositories |
| Depends on developers   | Yes: each machine or repository must opt in                | No: it applies to every session stored for the project                |

Both use the same rules, so a prompt the CLI already reduced is stored as the CLI sent it. For the
strictest projects, turn on both: the CLI setting keeps the content on the machine, and the project
setting makes sure no prompt text is stored even when a developer has not opted in.

## What is stored and what is replaced

| Stored as received                                      | Replaced before storage                                           |
| ------------------------------------------------------- | ----------------------------------------------------------------- |
| Command and skill names, agent and tool type names      | Prompt text other than commands, ticket keys and MR/PR references |
| Ticket keys and merge or pull request references        | Tool input and tool output                                        |
| Model names, token counts, costs, durations and metrics | File paths                                                        |
| Session, user and project identifiers                   | Error messages and descriptions                                   |
| Repository name and git remote                          | Session titles                                                    |
| Shared branch names such as `main` or `develop`         | Branch names without a ticket key                                 |
| The last two folders of the working directory           | Any other text field, including fields added later                |

A replaced field holds a `REDACTED:<FIELD>` placeholder, where `<FIELD>` is the field name in upper
case, for example `REDACTED:TOOL-INPUT` or `REDACTED:SESSION-TITLE`. A value that could not be
sanitized is stored as `REDACTED:FAILED`, and its metrics are still stored.

### Prompt examples

A prompt is reduced to the parts that identify the work: the command or skill it starts with, and
every ticket key and MR/PR reference found anywhere in the prompt. When other text was removed, a
fixed phrase follows after `·`, so the session still reads naturally in the dashboard:

- a prompt that starts with a command or skill ends with one of three phrases that name it: `Put <name> on the job`,
  `Handed it over to <name>` or `Let <name> run the show`. The phrase is picked from the session id,
  so one session always uses the same wording, and it names the command without its plugin prefix;
- any other prompt ends with `Chatted with the agent`.

The phrase depends only on the command name and the session, never on the removed text.

| Developer's prompt                                                    | Stored as                                                                |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `/review-pr !456 check the auth changes before merge`                 | `/review-pr !456 · Put review-pr on the job`                             |
| `/sdlc-factory:sdlc-standard EPMCDME-123 add retries to the uploader` | `/sdlc-factory:sdlc-standard EPMCDME-123 · Put sdlc-standard on the job` |
| `/commit`                                                             | `/commit`                                                                |
| `/review-pr !456`                                                     | `/review-pr !456` (nothing was removed, so no phrase is added)           |
| `fix the login bug from EPMCDME-123, see !456`                        | `EPMCDME-123 !456 · Chatted with the agent`                              |
| `compare with org/payments#24 and AB#981`                             | `payments#24 AB#981 · Chatted with the agent`                            |
| `review https://gitlab.example.com/team/app/-/merge_requests/77`      | `merge_requests/77 · Chatted with the agent`                             |
| `why does the build fail on the client's staging server?`             | `Chatted with the agent`                                                 |
| A background task notification that starts with `<task-notification>` | `<task-notification>`                                                    |

The phrase in a given session can be `Handed it over to review-pr` or `Let review-pr run the show`
instead of `Put review-pr on the job`. A reduced prompt is at most 200 characters, and a ticket key
or reference is never cut in the middle.

The following references are recognized in any letter case and kept as written:

- Jira-style keys: `EPMCDME-123`, `epmcdme-123`
- GitHub: `#24`, and `org/repo#24`, which is kept as `repo#24` without the organization
- Azure DevOps: `AB#123`
- GitLab: `!456`
- Merge and pull request URLs: only the path word and number, such as `pull/24` or
  `merge_requests/77`
- Issue URLs: only the path word and number, such as `issues/31` or `work_items/33`

Prompts that the agent tool writes itself are kept as their fixed marker only: a background task or
agent notification, the note that continues a session after a context reset
(`This session is being continued from a previous conversation`), the note before local command
output, and the `/clear` and `/resume` commands.

### Other field examples

| Field                | Received                                      | Stored as                 |
| -------------------- | --------------------------------------------- | ------------------------- |
| Git branch           | `feature/EPMCDME-5-login-retry`               | `EPMCDME-5`               |
| Git branch           | `feature/acme-bank-redesign`                  | `REDACTED:BRANCH`         |
| Git branch           | `main`                                        | `main`                    |
| Working directory    | `/Users/jdoe/clients/acme/payments-service`   | `acme/payments-service`   |
| Tool input           | `{"command": "cat config/acme-secrets.yaml"}` | `REDACTED:TOOL-INPUT`     |
| Error message        | `Cannot open /srv/acme/keys.pem`              | `REDACTED:ERROR-MESSAGES` |
| Tool and model names | `Bash`, `claude-opus-5-5`                     | `Bash`, `claude-opus-5-5` |
| Token counts, cost   | `21643`, `0.42`                               | `21643`, `0.42`           |

A branch keeps every ticket key it contains. It is stored unchanged only when the whole name is
exactly `main`, `master`, `develop`, `dev`, `qa`, `test`, `testing`, `perf`, `stage`, `staging` or
`prod`.

## Enable the feature for the deployment

Prompt sanitization is controlled at two levels: a feature flag makes it available on the
deployment, and the project switch turns it on for one project. The flag alone sanitizes nothing.

The flag is the `features:cliAnalyticsHidePrompts` component in `customer-config.yaml`. It is disabled
by default, and a missing component also counts as disabled. To make the switch available:

1. Set `CLI_ANALYTICS_LOG_HMAC_KEY` for the CodeMie API. See
   [API Configuration](../../admin/configuration/codemie/api-configuration.md#cli-analytics).
2. Set `enabled: true` for the component:

   ```yaml
   components:
     - id: "features:cliAnalyticsHidePrompts"
       settings:
         enabled: true
         name: "Hide prompts in AI Attribution"
         description: "Per-project setting that reduces CLI analytics to command and skill names, ticket keys and MR/PR references before storage. Needs CLI_ANALYTICS_LOG_HMAC_KEY."
         availableForExternal: false
   ```

3. Apply the configuration as described in
   [Customer Feature Configuration](../../admin/configuration/codemie/customer-feature-configuration.md#deployment).

| Behavior                     | Flag disabled                                               | Flag enabled                                                |
| ---------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- |
| Project settings             | The switch and its **Overview** row are hidden              | The switch and the row are shown while AI Attribution is on |
| New AI Attribution data      | Stored as received for every project                        | Sanitized for the projects that have the switch on          |
| `cli_analytics_hide_prompts` | Absent from responses; requests that contain it are refused | Returned and accepted according to the [role](#project-api) |

:::warning Disabling the flag stops sanitization
When the flag is disabled again, new data of every project is stored as received, including projects
that have the switch on. The value saved for each project is kept and applies again once the flag is
enabled.
:::

## Turn prompt sanitization on

Only a global **Admin** or **Maintainer** can change the setting. A Project Admin sees its state on
the project page but cannot change it. The setting is not available for personal projects.

1. Open **Settings → Administration → Projects management** and select the project.
2. Click **Edit Project**.
3. Make sure **Enable AI Attribution** is on. The sanitization switch is shown only while AI
   Attribution is enabled.
4. Turn on **Disable prompt storage**. Hover over the info icon next to it for a short summary
   of what is stored.
5. Click **Save**.

![Edit Project dialog with the prompt sanitization switch and its hint](./images/prompt-sanitization-toggle.png)

The project's **Overview** tab then shows **Disable prompt storage: Enabled**. To turn the
setting off, clear the switch and save.

When **Enable AI Attribution** is turned off, the sanitization setting is kept and shows again when
AI Attribution is turned back on.

If the switch is missing while AI Attribution is on, check that the project is not personal and that
the feature is [enabled for the deployment](#enable-the-feature-for-the-deployment).

:::warning Set the HMAC key before turning it on
The deployment must have `CLI_ANALYTICS_LOG_HMAC_KEY` set before any project turns prompt
sanitization on. For a sanitized project, CodeMie replaces the branch part of each session metric id
with an HMAC digest keyed by this secret. While the key is empty, the session metrics of that project
are refused with a `503` error that the client retries later, and an error is written to the backend log at startup.
Saving the setting is not blocked. See
[API Configuration](../../admin/configuration/codemie/api-configuration.md#cli-analytics).
:::

## Which sessions are sanitized

The decision is made once for each session, when CodeMie receives it. A session is sanitized when:

- it is stored under a project that has prompt sanitization on, or
- its git repository is registered to a project that has prompt sanitization on, even when the
  session itself is stored under another project, such as the developer's personal project.

Repository matching ignores letter case and accepts every form the CLI sends: an HTTPS URL, an SSH
address or a short `owner/repo` name.

Only data received after the setting is turned on is sanitized. Sessions stored before stay as they
were, and turning the setting off does not restore content that was already replaced.

## What AI Attribution shows for a sanitized session

The dashboard works as usual: costs, tokens, durations, models, tools, skills and commands are all
there. Content fields show their sanitized values:

- the **Sessions** list and the session details show the reduced opening prompt, for example
  `Prompt: /sdlc-factory:sdlc-standard EPMCDME-123 · Put sdlc-standard on the job`;
- a branch without a ticket key appears as `REDACTED:BRANCH` in the **Repositories** breakdown;
- a `REDACTED:` value counts as empty in labels and in search, so a session is labeled by its reduced
  first prompt, never by a placeholder title.

![Session details with a sanitized opening prompt](./images/prompt-sanitization-session.png)

Sessions sent by CLI versions released before the readable phrases may still show
`REDACTED:PROMPT` as their opening prompt. Such prompts that arrive now are converted into the
phrases above before storage.

## Known limits

- **Native Claude Code telemetry in `http/protobuf` format is dropped.** Protobuf records cannot be
  sanitized field by field, so they are not stored for sanitized sessions. Developers can switch the
  connection to `http/json` by running `codemie proxy connect --claude-otlp`, or by answering yes when
  `codemie setup` offers it.
- **Some lists are hidden as a whole.** For a sanitized session, the lists of compactions, git
  commits, MCP servers and plugins are replaced as a whole, so they and their counts no longer
  describe the session. Tools, skills, agents, commands and models are kept.
- **Content still travels to the server.** The project setting hides content before storage, not
  before sending. To keep content on the developer's machine, also turn on
  [CLI analytics privacy](../codemie-cli/analytics-privacy.md).
- **Early metrics of a session may be missed.** Session metrics that reach CodeMie before the
  session's first event, and that are stored under a personal or default project, are not yet tied
  to a registered repository and are stored as received.
- **Conversation history is not affected.** The setting covers AI Attribution analytics only, not
  conversations in CodeMie chat.

## Project API

The setting is the boolean `cli_analytics_hide_prompts` on the project create and update requests
and on the project responses. It follows the same access rules as `cli_analytics_enabled`:

- the key is returned only to global Admins and Maintainers and to the Project Admin of that project,
  and is absent for everyone else;
- a request that contains the key from any other user is refused with `403`, even when the value is
  `null` or unchanged;
- turning it on for a personal project is refused with `400`.

While the `features:cliAnalyticsHidePrompts` flag is disabled, the key is absent from every project
response, for all roles. A create or update request that contains it is refused with `400` for global
Admins and Maintainers, whatever the value, and with `403` for everyone else.

## Related

- [AI Attribution](./ai-attribution.md): the dashboard that shows the stored sessions.
- [Analytics Privacy](../codemie-cli/analytics-privacy.md): the same rules on the developer's
  machine, set with `codemie setup`.
- [Enable AI Analytics](../codemie-cli/enable-analytics.md): connect CodeMie CLI analytics.
