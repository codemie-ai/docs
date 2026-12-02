---
id: cloud-resources
sidebar_label: Cloud Resources
sidebar_position: 2
title: Step 2 - Cloud Resources
description: PostgreSQL database, Object Storage bucket, IAM role and network policy enforcement for Agent Substrate
pagination_prev: admin/deployment/extensions/codeminions/cluster-requirements
pagination_next: admin/deployment/extensions/codeminions/certificates
---

# Step 2: Cloud Resources

Agent Substrate keeps its state and the session snapshots outside the cluster. Before the installation, create the
following cloud resources:

| Resource                         | Used for                                                     | Used by                    |
| -------------------------------- | ------------------------------------------------------------ | -------------------------- |
| PostgreSQL database, 16 or later | State of Agent Substrate                                     | `ate-api-server`           |
| Object Storage bucket            | Golden snapshots of session templates and suspended sessions | `ate-api-server`, `atelet` |
| IAM role                         | Access to the bucket through IRSA                            | `ate-api-server`, `atelet` |

On AWS, the `codemie-terraform-aws-platform` repository creates all of them.

## Apply Terraform

1. In `deployment.conf` of `codemie-terraform-aws-platform`, turn on the Agent Substrate resources:

   ```bash
   # Agent Substrate: snapshot bucket, its IAM role, and a dedicated RDS instance
   TF_VAR_enable_substrate_snapshots_s3=true
   TF_VAR_substrate_db_config='{"enabled":true}'
   ```

2. Run the deployment script, as described in
   [Kubernetes Infrastructure Deployment](../../infrastructure-deployment/kubernetes.mdx):

   ```bash
   bash ./aws-terraform.sh
   ```

## Collect the Outputs

The script writes the database connection to `deployment_outputs.env`. Copy the file into the root of the
`codemie-helm-charts` repository: the deployment script reads the database connection and `AWS_DEFAULT_REGION` from it.

```bash title="Example from deployment_outputs.env"
# Agent Substrate database
SUBSTRATE_POSTGRES_DATABASE_HOST=...
SUBSTRATE_POSTGRES_DATABASE_PORT=...
SUBSTRATE_POSTGRES_DATABASE_NAME=...
SUBSTRATE_POSTGRES_DATABASE_USER=...
SUBSTRATE_POSTGRES_DATABASE_PASSWORD="..."
```

The bucket and the IAM role are Terraform outputs. Run in the `platform` directory of `codemie-terraform-aws-platform`:

```bash
terraform output substrate_snapshots_s3_bucket_name
terraform output substrate_aws_role_arn
```

Keep both values for [Step 4: Configure Values](./configure-values.md).

## Database Notes

- The roles and the schema of Agent Substrate are created by the deployment script in
  [Step 5: Deployment](./deployment/index.md). No manual SQL is needed.
- PostgreSQL 16 or later is required: the RDS master user is not a superuser, and the script grants it the schema owner
  role with `WITH SET TRUE`, available from PostgreSQL 16 on.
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
