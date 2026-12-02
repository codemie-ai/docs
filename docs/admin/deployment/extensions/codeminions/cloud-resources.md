---
id: cloud-resources
sidebar_label: Cloud Resources
sidebar_position: 2
title: Step 2 - Cloud Resources
description: Database, Object Storage bucket, IAM role and network policy enforcement for Agent Substrate
pagination_prev: admin/deployment/extensions/codeminions/cluster-requirements
pagination_next: admin/deployment/extensions/codeminions/certificates
---

# Step 2: Cloud Resources

Agent Substrate keeps its state and the session snapshots outside the cluster, in the following cloud resources:

| Resource                    | Used for                                                     | Used by                    |
| --------------------------- | ------------------------------------------------------------ | -------------------------- |
| CodeMie PostgreSQL instance | State of Agent Substrate, in its own database `substrate`    | `ate-api-server`           |
| Object Storage bucket       | Golden snapshots of session templates and suspended sessions | `ate-api-server`, `atelet` |
| IAM role                    | Access to the bucket through IRSA                            | `ate-api-server`, `atelet` |

Agent Substrate shares the PostgreSQL instance of AI/Run CodeMie and needs no instance of its own. On AWS, the
`codemie-terraform-aws-platform` repository creates the bucket and the IAM role.

![CodeMinions cloud resources](./images/codeminions-cloud-resources.drawio.png)

## Apply Terraform

1. In `deployment.conf` of `codemie-terraform-aws-platform`, turn on the snapshot bucket and its IAM role:

   ```bash
   # Agent Substrate: snapshot bucket and its IAM role
   TF_VAR_enable_substrate_snapshots_s3=true
   ```

   Keep `substrate_db_config` turned off: Agent Substrate uses the CodeMie RDS instance.

2. Run the deployment script, as described in
   [Kubernetes Infrastructure Deployment](../../infrastructure-deployment/kubernetes.mdx):

   ```bash
   bash ./aws-terraform.sh
   ```

## Collect the Outputs

Copy `deployment_outputs.env` into the root of the `codemie-helm-charts` repository. The deployment script reads
`AWS_DEFAULT_REGION` and the connection of the CodeMie RDS instance from it:

```bash title="Example from deployment_outputs.env"
# Database Outputs
CODEMIE_POSTGRES_DATABASE_HOST=...
CODEMIE_POSTGRES_DATABASE_PORT=...
CODEMIE_POSTGRES_DATABASE_NAME=...
CODEMIE_POSTGRES_DATABASE_USER=...
CODEMIE_POSTGRES_DATABASE_PASSWORD="..."
```

The bucket and the IAM role are Terraform outputs. Run in the `platform` directory of `codemie-terraform-aws-platform`:

```bash
terraform output substrate_snapshots_s3_bucket_name
terraform output substrate_aws_role_arn
```

Keep both values for [Step 4: Configure Values](./configure-values.md).

## Database Notes

- The deployment script in [Step 5: Deployment](./deployment/index.md) creates the database `substrate` on the CodeMie
  RDS instance, with its roles and schema. The CodeMie database stays untouched. No manual SQL is needed.
- `ate-api-server` connects with a password over TLS. RDS IAM authentication is not supported.

## Network Policy Enforcement

The Helm charts restrict traffic between the sandboxes, Agent Substrate and agentgateway with Kubernetes
`NetworkPolicy` resources. The cluster network plugin must enforce them, otherwise the policies have no effect.

The platform Terraform turns on `enableNetworkPolicy` in the `vpc-cni` add-on of EKS. Check it:

```bash
aws eks describe-addon --cluster-name <cluster-name> --addon-name vpc-cni \
  --query addon.configurationValues --output text
```

The output must contain `"enableNetworkPolicy": "true"`.

## Next Steps

Continue with [Step 3: Certificates](./certificates.md).
