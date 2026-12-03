---
id: codemie-access
sidebar_label: CodeMie Access
sidebar_position: 5
title: Step 5 - CodeMie Access
description: Access of the CodeMie backend to the Agent Substrate API
pagination_prev: admin/deployment/extensions/codeminions/agent-substrate
pagination_next: admin/deployment/extensions/codeminions/worker-pool
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Step 5: CodeMie Access

The CodeMie backend starts and stops the sessions through the Agent Substrate API. This step opens the network path to
the API and gives the backend rights in its own atespace, `codemie`.

## What Is Deployed

<div className="table-nowrap-1">

| Part                                | Contents                                                                                                                                                                    |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Label `ate.dev/api-access=true`     | <ul><li>On the CodeMie namespace</li><li>The `NetworkPolicy` of `ate-api-server` admits only the pods of labelled namespaces</li></ul>                                      |
| Atespace `codemie`                  | <ul><li>The space of the CodeMinions sessions in Agent Substrate</li></ul>                                                                                                  |
| Access policy of atespace `codemie` | <ul><li>Role `editor` for the backend, by its SPIFFE ID `spiffe://cluster.local/ns/codemie/sa/codemie`</li><li>The backend calls the API with its pod certificate</li></ul> |

</div>

The atespace and the access policy are kept in the Agent Substrate database, not in Kubernetes: `kubectl-ate` creates
them through the Agent Substrate API.

![CodeMinions deployment progress after Step 5](./images/codeminions-progress-step-5.drawio.png)

:::warning Never a global role

The backend gets `editor` on its atespace only. With a global role, it sees other atespace objects at start and turns the
sessions off.

:::

## Values

No values to change. The commands below use the CodeMie namespace `codemie`; for another namespace, see
[Step 4: Values](./agent-substrate.md#values).

## Deploy

<Tabs>
<TabItem value="script" label="Script" default>

The deployment script runs this step in the run of [Step 4](./agent-substrate.md#deploy): nothing to run here. Go to
[Check](#check).

</TabItem>
<TabItem value="manual" label="Manual">

`ate-api-server` must be running, see [Step 4](./agent-substrate.md#check).

1. Let the pods of the CodeMie namespace reach the Agent Substrate API:

   ```bash
   kubectl label namespace codemie ate.dev/api-access=true --overwrite
   ```

2. Create the atespace:

   ```bash
   kubectl ate create atespace codemie
   ```

3. Give the backend the `editor` role in it:

   ```bash
   printf 'bindings:\n- role: editor\n  members:\n  - user:spiffe://cluster.local/ns/codemie/sa/codemie\n' \
     | kubectl ate create access-policy -a codemie -f -
   ```

</TabItem>
</Tabs>

## Check

1. The CodeMie namespace has the label:

   ```bash
   kubectl get namespace codemie -L ate.dev/api-access
   ```

   Example output:

   ```text
   NAME      STATUS   AGE     API-ACCESS
   codemie   Active   6d10h   true
   ```

2. The atespace exists:

   ```bash
   kubectl ate get atespace codemie
   ```

3. The access policy grants the backend:

   ```bash
   kubectl ate get access-policy -a codemie -o yaml
   ```

   The output must hold role `editor` with member `user:spiffe://cluster.local/ns/codemie/sa/codemie`.

## Next Steps

Continue with [Step 6: Worker Pool and Session](./worker-pool.md).
