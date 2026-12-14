---
id: enable-and-verify
sidebar_label: Enable and Verify
sidebar_position: 9
title: Step 9 - Enable and Verify
description: Switch on CodeMinions in CodeMie and verify the installation
pagination_prev: admin/deployment/extensions/codeminions/codemie-api
pagination_next: null
---

# Step 9: Enable and Verify

After [Step 8](./codemie-api.md), CodeMinions are installed but switched off. This step switches them on, enables
them for a project and runs the first session.

## Switch On CodeMinions

1. Switch on CodeMinions in the customer config of the backend:

   ```yaml title="codemie-api/values-aws.yaml"
   extraObjects:
     - apiVersion: v1
       kind: ConfigMap
       metadata:
         name: codemie-custom-customer-config
       data:
         customer-config.yaml: |
           ---
           components:
             # ...
             # highlight-start
             - id: "features:codeminions"
               settings:
                 enabled: true
                 name: "CodeMinions"
                 description: "CodeMinions sessions on the sandbox substrate"
             # highlight-end
             # ...
   ```

   The environment variable `FEATURE_CODEMINIONS` of the backend overrides this switch.

2. Deploy the `codemie-api` chart again, as in [Step 8: CodeMie API](./codemie-api.md#deploy).

3. Restart the backend. It reads the customer config only at start, and the chart does not restart the pods when the
   ConfigMap changes:

   ```bash
   kubectl -n codemie rollout restart deployment/codemie
   kubectl -n codemie rollout status deployment/codemie
   ```

4. Check the backend log:

   ```bash
   kubectl -n codemie logs deployment/codemie | grep -E 'CodeMinions (owner started|unavailable)'
   ```

   Example output:

   ```text
   CodeMinions owner started: owner=... capacity=40
   ```

   `CodeMinions unavailable: <reason>` means that the backend cannot use Agent Substrate, the line gives the reason.

:::warning Switching off

When CodeMinions are switched off, the backend stops managing the sessions, but the running sandboxes keep running and
holding their workers. Stop the sessions before switching CodeMinions off.

:::

## Enable a Project

CodeMinions are enabled per project. A request in a project that is not enabled is refused with `403`
`project_not_enabled`.

1. As an administrator, open **Settings** > **Administration** > **CodeMinions**.
2. Select the project and click **Enable**.

The project is listed with the switch **Enabled** on. The same page switches CodeMinions off for a project.

## Run the First Session

1. Open **Assistants** and click **Create CodeMinion**. For the first check, create a CodeMinion without repositories
   and integrations.
2. Start a chat with the CodeMinion and send a message, for example: `Run node --version`. The status in the chat
   header changes from **Starting** to **Working**, and the CodeMinion answers.

   An answer means that the sandbox started and reached the model through agentgateway (`/llm/`).

3. Check the sandbox of the session:

   ```bash
   kubectl ate get actors -a codemie
   ```

   The actor of the session is listed in state `RUNNING`.

4. Check the access to integrations (`/i/`): ask the CodeMinion to run `npm view left-pad version`. It must print a
   version number: the request went through agentgateway to `registry.npmjs.org`.

5. Check the suspend and resume. Leave the session idle for about 15 minutes (`CODEMINIONS_IDLE_S`): the status changes to **Sleeping**, and the
   actor to `SUSPENDED`. Send a message: the status changes to **Waking** and then to **Working**, and the session
   continues where it stopped.

6. Click the stop button in the chat header. The status changes to **Stopped**, and the actor is deleted.
