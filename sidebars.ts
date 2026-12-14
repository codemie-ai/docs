import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  mainSidebar: [
    {
      type: 'doc',
      id: 'index',
      label: 'Home',
    },
    {
      type: 'category',
      label: 'Getting Started',
      link: {
        type: 'doc',
        id: 'user-guide/getting-started/index',
      },
      collapsed: false,
      items: [
        'user-guide/getting-started/what-is-codemie',
        'user-guide/getting-started/codemie-capabilities',
        'user-guide/getting-started/use-cases',
        'user-guide/getting-started/enterprise-features',
        'user-guide/getting-started/meet-faq-assistant',
        'user-guide/getting-started/help-center',
        'user-guide/getting-started/release-notes',
        'user-guide/getting-started/glossary',
      ],
    },
    {
      type: 'category',
      label: 'User Manuals',
      link: {
        type: 'doc',
        id: 'user-guide/index',
      },
      collapsed: true,
      items: [
        {
          type: 'category',
          label: 'Assistants',
          link: {
            type: 'doc',
            id: 'user-guide/assistants/assistants-overview',
          },
          collapsed: true,
          items: [
            'user-guide/assistants/create-assistant',
            'user-guide/assistants/sharing-assistants',
            'user-guide/assistants/edit-assistants',
            'user-guide/assistants/assistant-version-history',
            'user-guide/assistants/delete-assistants-and-chats',
            'user-guide/assistants/assistant-templates',
            'user-guide/assistants/create-assistant-from-a-template',
            'user-guide/assistants/marketplace-overview',
            'user-guide/assistants/marketplace-publishing',
            'user-guide/assistants/assistant-categories-management',
            'user-guide/assistants/clone-assistant-from-marketplace',
            'user-guide/assistants/sub-assistants-multi-assistant-orchestrator',
            'user-guide/assistants/context-compression',
            {
              type: 'category',
              label: 'Organizing and Managing Communication with Assistants',
              collapsed: true,
              items: [
                'user-guide/assistants/favorites',
                'user-guide/assistants/pinned-assistants',
                'user-guide/assistants/search-chats',
                'user-guide/assistants/group-chats',
                'user-guide/assistants/folders-overview',
                'user-guide/assistants/supported-file-formats-and-csv-handling-in-chat-assistant',
                'user-guide/assistants/share-assistant-chat-with-other-users',
                'user-guide/assistants/export-assistant-chat-messages-to-word-and-pdf-formats',
                'user-guide/assistants/html-preview',
                'user-guide/assistants/copy-table',
                'user-guide/assistants/chat-input-settings',
                'user-guide/assistants/chat-notifications',
                {
                  type: 'category',
                  label: 'Agent Workspace',
                  link: {
                    type: 'doc',
                    id: 'user-guide/assistants/agent-workspace/agent-workspace',
                  },
                  collapsed: true,
                  items: ['user-guide/assistants/agent-workspace/workspace-file-preview'],
                },
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Skills',
          link: {
            type: 'doc',
            id: 'user-guide/skills/skills-index',
          },
          collapsed: true,
          items: [
            'user-guide/skills/skills-overview',
            'user-guide/skills/create-skill',
            'user-guide/skills/attach-skills-to-assistants',
            'user-guide/skills/manage-skills',
            'user-guide/skills/marketplace-skills',
            'user-guide/skills/skills-in-chat',
            'user-guide/skills/skills-in-workflow',
          ],
        },
        {
          type: 'category',
          label: 'Workflows',
          link: {
            type: 'doc',
            id: 'user-guide/workflows/workflows-index',
          },
          collapsed: true,
          items: [
            'user-guide/workflows/workflows-overview',
            'user-guide/workflows/create-workflow',
            'user-guide/workflows/subworkflows',
            'user-guide/workflows/workflow-version-history',
            'user-guide/workflows/llm-model-name-in-workflow',
            'user-guide/workflows/workflow-templates',
            'user-guide/workflows/create-workflow-from-template',
            'user-guide/workflows/share-workflow-execution',
            'user-guide/workflows/exporting-workflow-execution',
            'user-guide/workflows/exporting-node-call-history',
            'user-guide/workflows/assistant-panel-in-executions',
            'user-guide/workflows/marketplace-overview',
            'user-guide/workflows/marketplace-publishing',
            'user-guide/workflows/clone-workflow-from-marketplace',
            {
              type: 'category',
              label: 'YAML Configuration',
              link: {
                type: 'doc',
                id: 'user-guide/workflows/configuration/workflow-configuration-overview',
              },
              collapsed: true,
              items: [
                'user-guide/workflows/configuration/introduction',
                'user-guide/workflows/configuration/configuration-reference',
                'user-guide/workflows/configuration/workflow-states',
                'user-guide/workflows/configuration/state-transitions',
                'user-guide/workflows/configuration/context-management',
                'user-guide/workflows/configuration/advanced-features',
                'user-guide/workflows/configuration/specialized-nodes',
                'user-guide/workflows/configuration/integration-capabilities',
                'user-guide/workflows/configuration/best-practices',
                'user-guide/workflows/configuration/examples',
                'user-guide/workflows/configuration/troubleshooting',
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Integrations and Tools',
          link: {
            type: 'doc',
            id: 'user-guide/tools_integrations/tools_integrations',
          },
          collapsed: true,
          items: [
            {
              type: 'doc',
              id: 'user-guide/tools_integrations/integrations/integrations',
              label: 'Integrations',
            },
            {
              type: 'category',
              label: 'Tools',
              link: {
                type: 'doc',
                id: 'user-guide/tools_integrations/tools/overview',
              },
              collapsed: true,
              items: [
                'user-guide/tools_integrations/tools/a2a',
                'user-guide/tools_integrations/tools/keycloak',
                'user-guide/tools_integrations/tools/sonarqube',
                'user-guide/tools_integrations/tools/sql',
                'user-guide/tools_integrations/tools/telegram',
                'user-guide/tools_integrations/tools/azure',
                'user-guide/tools_integrations/tools/gcp',
                'user-guide/tools_integrations/tools/aws',
                'user-guide/tools_integrations/tools/kubernetes',
                'user-guide/tools_integrations/tools/webhook',
                'user-guide/tools_integrations/tools/elastic',
                'user-guide/tools_integrations/tools/codebase-tools',
                'user-guide/tools_integrations/tools/email-sender-tool',
                'user-guide/tools_integrations/tools/openapi-tool',
                'user-guide/tools_integrations/tools/jira',
                'user-guide/tools_integrations/tools/litellm',
                'user-guide/tools_integrations/tools/confluence',
                'user-guide/tools_integrations/tools/reportportal',
                'user-guide/tools_integrations/tools/quality-assurance-with-jira-zephyr-scale-addon',
                'user-guide/tools_integrations/tools/servicenow',
                'user-guide/tools_integrations/tools/scheduler',
                'user-guide/tools_integrations/tools/xray',
                'user-guide/tools_integrations/tools/plugin',
                'user-guide/tools_integrations/tools/filesystem',
                'user-guide/tools_integrations/tools/ms-teams-bot',
                'user-guide/tools_integrations/tools/ms-exchange',
                {
                  type: 'category',
                  label: 'Git',
                  link: {
                    type: 'doc',
                    id: 'user-guide/tools_integrations/tools/git-overview',
                  },
                  collapsed: true,
                  items: [
                    'user-guide/tools_integrations/tools/git-github-gitlab-bitbucket',
                    'user-guide/tools_integrations/tools/git-azuredevops',
                  ],
                },
                {
                  type: 'category',
                  label: 'Azure DevOps',
                  link: {
                    type: 'doc',
                    id: 'user-guide/tools_integrations/tools/azure-devops/azure-devops',
                  },
                  collapsed: true,
                  items: [
                    'user-guide/tools_integrations/tools/azure-devops/azure-devops-work-items',
                    'user-guide/tools_integrations/tools/azure-devops/azure-devops-wiki',
                    'user-guide/tools_integrations/tools/azure-devops/azure-devops-test-plans',
                  ],
                },
                {
                  type: 'category',
                  label: 'MCP',
                  link: {
                    type: 'doc',
                    id: 'user-guide/tools_integrations/tools/mcp/mcp',
                  },
                  collapsed: true,
                  items: [
                    'user-guide/tools_integrations/tools/mcp/adding-an-mcp-server',
                    'user-guide/tools_integrations/tools/mcp/mcp-integration-credentials',
                    'user-guide/tools_integrations/tools/mcp/clone-mcp-server',
                    'user-guide/tools_integrations/tools/mcp/mcp-server-instructions',
                    'user-guide/tools_integrations/tools/mcp/mcp-generated-files',
                    'user-guide/tools_integrations/tools/mcp/mcp-management',
                  ],
                },
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Data Sources',
          link: {
            type: 'doc',
            id: 'user-guide/data-source/data-source',
          },
          collapsed: true,
          items: [
            {
              type: 'category',
              label: 'Data Source Overview',
              link: {
                type: 'doc',
                id: 'user-guide/data-source/data-source-overview/data-source-overview',
              },
              collapsed: true,
              items: [
                'user-guide/data-source/data-source-overview/indexing-data-sources',
                'user-guide/data-source/data-source-overview/indexing-duration',
                'user-guide/data-source/data-source-overview/refresh-integrations',
              ],
            },
            {
              type: 'category',
              label: 'DataSources Types',
              collapsed: true,
              items: [
                'user-guide/data-source/datasources-types/add-git-data-sources',
                'user-guide/data-source/datasources-types/add-confluence-pages',
                'user-guide/data-source/datasources-types/add-jira-data-source',
                'user-guide/data-source/datasources-types/add-xray-data-source',
                'user-guide/data-source/datasources-types/add-file-datasource',
                'user-guide/data-source/datasources-types/add-google-data-source',
                'user-guide/data-source/datasources-types/add-aws-knowledge-bases',
                'user-guide/data-source/datasources-types/add-azure-devops-wiki-data-source',
                'user-guide/data-source/datasources-types/add-azure-devops-work-items-data-source',
                'user-guide/data-source/datasources-types/add-xwiki-data-source',
                'user-guide/data-source/datasources-types/add-provider-datasource',
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Schedulers',
          link: {
            type: 'doc',
            id: 'user-guide/schedulers/schedulers',
          },
          collapsed: true,
          items: ['user-guide/schedulers/create-scheduler', 'user-guide/schedulers/monitor-runs'],
        },
        {
          type: 'category',
          label: 'AI Katas',
          link: {
            type: 'doc',
            id: 'user-guide/ai-katas/ai-katas',
          },
          collapsed: true,
          items: [
            'user-guide/ai-katas/katas-overview',
            'user-guide/ai-katas/working-with-katas',
            'user-guide/ai-katas/leaderboard',
            'user-guide/ai-katas/manage-katas-admin',
          ],
        },
        {
          type: 'category',
          label: '✨ CodeMie CLI',
          link: {
            type: 'doc',
            id: 'user-guide/codemie-cli/codemie-cli',
          },
          collapsed: true,
          items: [
            'user-guide/codemie-cli/enable-analytics',
            'user-guide/codemie-cli/assistants-integration',
            'user-guide/codemie-cli/skills-integration',
            {
              type: 'category',
              label: 'Claude',
              link: {
                type: 'doc',
                id: 'user-guide/codemie-cli/claude/codemie-claude',
              },
              collapsed: true,
              items: [
                'user-guide/codemie-cli/claude/codemie-claude-skills',
                'user-guide/codemie-cli/claude/sdk-cli-reference',
                'user-guide/codemie-cli/claude/claude-desktop',
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'IDE Extensions',
          link: {
            type: 'doc',
            id: 'user-guide/ide/index',
          },
          collapsed: true,
          items: [
            'user-guide/ide/jetbrains-plugin',
            'user-guide/ide/vscode-copilot-extension',
            'user-guide/ide/vscode-native-extension',
          ],
        },
        {
          type: 'category',
          label: 'Chrome Extension',
          link: {
            type: 'doc',
            id: 'user-guide/chrome-extension/index',
          },
          collapsed: true,
          items: [
            'user-guide/chrome-extension/installation',
            'user-guide/chrome-extension/privacy-policy',
          ],
        },
        {
          type: 'category',
          label: 'Standalone',
          link: {
            type: 'doc',
            id: 'user-guide/standalone/index',
          },
          collapsed: true,
          items: ['user-guide/standalone/run-guide'],
        },
        {
          type: 'category',
          label: 'Control Plane',
          link: {
            type: 'doc',
            id: 'user-guide/control-plane/control-plane',
          },
          collapsed: true,
          items: [
            'user-guide/control-plane/on-dedicated-vdi',
            'user-guide/control-plane/configuration',
          ],
        },
        {
          type: 'category',
          label: 'Analytics',
          link: {
            type: 'doc',
            id: 'user-guide/analytics/analytics-overview',
          },
          collapsed: true,
          items: [
            'user-guide/analytics/spend-inventory',
            'user-guide/analytics/ai-attribution',
            'user-guide/analytics/ai-champions-leaderboard',
            'user-guide/analytics/routing-analytics',
          ],
        },
        {
          type: 'category',
          label: 'Applications',
          link: {
            type: 'doc',
            id: 'user-guide/applications/index',
          },
          collapsed: true,
          items: [
            {
              type: 'category',
              label: 'Hosted Applications',
              link: {
                type: 'doc',
                id: 'user-guide/applications/hosted-applications/hosted-applications',
              },
              collapsed: true,
              items: [
                'user-guide/applications/hosted-applications/create-and-upload',
                'user-guide/applications/hosted-applications/versions-and-validation',
                'user-guide/applications/hosted-applications/card-cover',
                'user-guide/applications/hosted-applications/share',
                'user-guide/applications/hosted-applications/open-and-view',
                'user-guide/applications/hosted-applications/manage',
                'user-guide/applications/hosted-applications/usage-analytics',
              ],
            },
            'user-guide/applications/integration-guide',
          ],
        },
        {
          type: 'category',
          label: 'API',
          link: {
            type: 'doc',
            id: 'user-guide/api/index',
          },
          collapsed: true,
          items: [
            'user-guide/api/client-secret-access',
            'user-guide/api/user-password-access',
            'user-guide/api/settings-transfer',
          ],
        },
        {
          type: 'category',
          label: 'Project & User Management',
          link: {
            type: 'doc',
            id: 'user-guide/project-user-management/index',
          },
          collapsed: true,
          items: [
            'user-guide/project-user-management/projects',
            'user-guide/project-user-management/users',
          ],
        },
        {
          type: 'category',
          label: '✨ Budget Management',
          link: {
            type: 'doc',
            id: 'user-guide/budget-management/budget-management',
          },
          collapsed: true,
          items: [
            'user-guide/budget-management/project-budgets',
            'user-guide/budget-management/chargeback-cost-centers',
            'user-guide/budget-management/budget-attribution',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Administration',
      link: {
        type: 'doc',
        id: 'admin/index',
      },
      collapsed: true,
      items: [
        {
          type: 'category',
          label: 'Architecture',
          link: {
            type: 'doc',
            id: 'admin/architecture/architecture-overview',
          },
          collapsed: true,
          items: [
            'admin/architecture/architecture-kubernetes',
            'admin/architecture/architecture-on-vm',
          ],
        },
        {
          type: 'category',
          label: 'Deployment',
          link: {
            type: 'doc',
            id: 'admin/deployment/index',
          },
          collapsed: true,
          items: [
            {
              type: 'category',
              label: 'Prerequisites',
              link: {
                type: 'doc',
                id: 'admin/deployment/prerequisites/prerequisites-overview',
              },
              collapsed: true,
              items: [
                {
                  type: 'category',
                  label: 'Kubernetes',
                  link: {
                    type: 'doc',
                    id: 'admin/deployment/prerequisites/prerequisites-kubernetes',
                  },
                  collapsed: true,
                  items: [
                    'admin/deployment/prerequisites/kubernetes/aws-iam-roles-and-permissions',
                  ],
                },
                'admin/deployment/prerequisites/prerequisites-on-vm',
              ],
            },
            {
              type: 'category',
              label: 'Infrastructure Deployment',
              link: {
                type: 'doc',
                id: 'admin/deployment/infrastructure-deployment/infrastructure-deployment-overview',
              },
              collapsed: true,
              items: [
                'admin/deployment/infrastructure-deployment/infrastructure-deployment-kubernetes',
                'admin/deployment/infrastructure-deployment/infrastructure-deployment-on-vm',
              ],
            },
            {
              type: 'category',
              label: 'Platform Deployment',
              link: {
                type: 'doc',
                id: 'admin/deployment/platform-deployment/platform-deployment-overview',
              },
              collapsed: true,
              items: [
                {
                  type: 'category',
                  label: 'Automated Deployment',
                  link: {
                    type: 'doc',
                    id: 'admin/deployment/platform-deployment/automated/platform-automated-overview',
                  },
                  collapsed: true,
                  items: [
                    'admin/deployment/platform-deployment/automated/platform-automated-kubernetes',
                    'admin/deployment/platform-deployment/automated/on-vm',
                  ],
                },
                {
                  type: 'category',
                  label: 'Manual Deployment',
                  link: {
                    type: 'doc',
                    id: 'admin/deployment/platform-deployment/manual/platform-manual-overview',
                  },
                  collapsed: true,
                  items: [
                    {
                      type: 'category',
                      label: 'Kubernetes',
                      link: {
                        type: 'doc',
                        id: 'admin/deployment/platform-deployment/manual/kubernetes/platform-manual-kubernetes-overview',
                      },
                      collapsed: true,
                      items: [
                        'admin/deployment/platform-deployment/manual/kubernetes/k8s-components',
                        'admin/deployment/platform-deployment/manual/kubernetes/data-layer',
                        'admin/deployment/platform-deployment/manual/kubernetes/security-and-identity',
                        'admin/deployment/platform-deployment/manual/kubernetes/platform-config',
                        'admin/deployment/platform-deployment/manual/kubernetes/plugin-engine',
                        'admin/deployment/platform-deployment/manual/kubernetes/core-components',
                        'admin/deployment/platform-deployment/manual/kubernetes/observability',
                      ],
                    },
                  ],
                },
              ],
            },
            {
              type: 'doc',
              id: 'admin/deployment/accessing-applications',
              label: 'Accessing Applications',
            },
            {
              type: 'category',
              label: 'Extensions',
              link: {
                type: 'doc',
                id: 'admin/deployment/extensions/extensions-overview',
              },
              collapsed: true,
              items: [
                {
                  type: 'category',
                  label: '✨ LiteLLM Proxy',
                  link: {
                    type: 'doc',
                    id: 'admin/deployment/extensions/litellm-proxy/litellm-proxy-overview',
                  },
                  collapsed: true,
                  items: [
                    'admin/deployment/extensions/litellm-proxy/postgres-setup',
                    'admin/deployment/extensions/litellm-proxy/configure-values',
                    'admin/deployment/extensions/litellm-proxy/auth-secrets',
                    'admin/deployment/extensions/litellm-proxy/model-config',
                    {
                      type: 'category',
                      label: 'Deployment',
                      link: {
                        type: 'doc',
                        id: 'admin/deployment/extensions/litellm-proxy/deployment/deployment-overview',
                      },
                      collapsed: true,
                      items: [
                        'admin/deployment/extensions/litellm-proxy/deployment/automated-deployment',
                        'admin/deployment/extensions/litellm-proxy/deployment/manual-deployment',
                      ],
                    },
                    'admin/deployment/extensions/litellm-proxy/migration-guide',
                  ],
                },
                {
                  type: 'category',
                  label: '✨ Assistants Evaluation',
                  link: {
                    type: 'doc',
                    id: 'admin/deployment/extensions/assistants-evaluation/assistants-evaluation',
                  },
                  collapsed: true,
                  items: [
                    'admin/deployment/extensions/assistants-evaluation/prerequisites',
                    'admin/deployment/extensions/assistants-evaluation/system-requirements',
                    'admin/deployment/extensions/assistants-evaluation/deployment-prerequisites',
                    {
                      type: 'category',
                      label: 'Deployment',
                      link: {
                        type: 'doc',
                        id: 'admin/deployment/extensions/assistants-evaluation/deployment/deployment-overview',
                      },
                      collapsed: true,
                      items: [
                        'admin/deployment/extensions/assistants-evaluation/deployment/automated-deployment',
                        'admin/deployment/extensions/assistants-evaluation/deployment/manual-deployment',
                      ],
                    },
                    'admin/deployment/extensions/assistants-evaluation/post-deployment',
                    'admin/deployment/extensions/assistants-evaluation/troubleshooting',
                  ],
                },
                'admin/deployment/extensions/ai-code-explorer/ai-code-explorer',
                'admin/deployment/extensions/mf-lens/mf-lens',
                'admin/deployment/extensions/control-plane/control-plane',
                {
                  type: 'category',
                  label: '✨ CodeMinions',
                  link: {
                    type: 'doc',
                    id: 'admin/deployment/extensions/codeminions/codeminions',
                  },
                  collapsed: true,
                  items: [
                    'admin/deployment/extensions/codeminions/cluster-requirements',
                    'admin/deployment/extensions/codeminions/cloud-resources',
                    'admin/deployment/extensions/codeminions/agentgateway',
                    'admin/deployment/extensions/codeminions/agent-substrate',
                    'admin/deployment/extensions/codeminions/codemie-access',
                    'admin/deployment/extensions/codeminions/worker-pool',
                    'admin/deployment/extensions/codeminions/integration-gateway',
                    'admin/deployment/extensions/codeminions/codemie-api',
                    'admin/deployment/extensions/codeminions/enable-and-verify',
                  ],
                },
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Configuration',
          link: {
            type: 'doc',
            id: 'admin/configuration/index',
          },
          collapsed: true,
          items: [
            {
              type: 'category',
              label: 'CodeMie',
              collapsed: true,
              items: [
                'admin/configuration/codemie/datasources-configuration',
                'admin/configuration/codemie/customer-feature-configuration',
                'admin/configuration/codemie/hosted-applications',
                'admin/configuration/codemie/dynamic-customer-configuration',
                'admin/configuration/codemie/code-executor-configuration',
                'admin/configuration/codemie/headroom-configuration',
                'admin/configuration/codemie/scaling-configuration',
                {
                  type: 'category',
                  label: 'AI Models Integration',
                  link: {
                    type: 'doc',
                    id: 'admin/configuration/codemie/ai-models-integration/ai-models-integration-overview',
                  },
                  collapsed: true,
                  items: [
                    'admin/configuration/codemie/ai-models-integration/codemie-native-llm-config',
                    'admin/configuration/codemie/ai-models-integration/switchyard-model-routing',
                    'admin/configuration/codemie/ai-models-integration/litellm-native-auto-routing',
                    {
                      type: 'category',
                      label: 'Enable LLM Models in Cloud accounts',
                      collapsed: true,
                      items: [
                        'admin/configuration/codemie/ai-models-integration/azure-openai',
                        'admin/configuration/codemie/ai-models-integration/aws-bedrock',
                        'admin/configuration/codemie/ai-models-integration/google-vertex-ai',
                      ],
                    },
                  ],
                },
                'admin/configuration/codemie/api-configuration',
                'admin/configuration/codemie/speech-to-text-configuration',
                'admin/configuration/codemie/platform-administration',
                'admin/configuration/codemie/global-model-management',
                'admin/configuration/codemie/marketplace-management',
                'admin/configuration/codemie/project-budget-management',
                'admin/configuration/codemie/provisioning-clients',
                'admin/configuration/codemie/servicenow-budget-integration',
                {
                  type: 'category',
                  label: 'White-Label Theming',
                  link: {
                    type: 'doc',
                    id: 'admin/configuration/codemie/white-label/white-label-overview',
                  },
                  collapsed: true,
                  items: [
                    'admin/configuration/codemie/white-label/package-reference',
                    'admin/configuration/codemie/white-label/keycloak-package-reference',
                  ],
                },
              ],
            },
            {
              type: 'category',
              label: 'Access Control',
              link: {
                type: 'doc',
                id: 'admin/configuration/access-control/access-control-overview',
              },
              collapsed: true,
              items: [
                'admin/configuration/access-control/initial-realm-setup',
                'admin/configuration/access-control/platform-managed-mode-configuration',
                'admin/configuration/access-control/idp-managed-mode-configuration',
                {
                  type: 'category',
                  label: 'User Provisioning',
                  link: {
                    type: 'doc',
                    id: 'admin/configuration/access-control/user-provisioning/user-provisioning-overview',
                  },
                  collapsed: true,
                  items: [
                    'admin/configuration/access-control/user-provisioning/manual-creation',
                    'admin/configuration/access-control/user-provisioning/keycloak-assistant',
                    'admin/configuration/access-control/user-provisioning/keycloak-entra-id',
                  ],
                },
                {
                  type: 'category',
                  label: 'User Authorization',
                  link: {
                    type: 'doc',
                    id: 'admin/configuration/access-control/user-authorization/user-authorization-overview',
                  },
                  collapsed: true,
                  items: [
                    'admin/configuration/access-control/user-authorization/assign-roles',
                    'admin/configuration/access-control/user-authorization/assign-attributes',
                    'admin/configuration/access-control/user-authorization/configure-guest-mapper',
                  ],
                },
              ],
            },
            {
              type: 'category',
              label: 'Extensions',
              collapsed: true,
              items: [
                {
                  type: 'category',
                  label: '✨ Assistants Evaluation',
                  collapsed: true,
                  items: [
                    'admin/configuration/extensions/assistants-evaluation/data-volume-maintenance',
                  ],
                },
                {
                  type: 'category',
                  label: '✨ LiteLLM Proxy',
                  collapsed: true,
                  items: [
                    'admin/configuration/extensions/litellm-proxy/budget-configuration',
                    'admin/configuration/extensions/litellm-proxy/model-configuration',
                    'admin/configuration/extensions/litellm-proxy/spend-logs-retention',
                  ],
                },
                {
                  type: 'category',
                  label: 'AWS',
                  collapsed: true,
                  items: ['admin/configuration/extensions/aws-agentcore/agentcore'],
                },
              ],
            },
            {
              type: 'category',
              label: 'Observability',
              link: {
                type: 'doc',
                id: 'admin/configuration/observability/observability-overview',
              },
              collapsed: true,
              items: [
                'admin/configuration/observability/logs-retention',
                'admin/configuration/observability/metrics-index-rotation',
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Security & Compliance',
          link: {
            type: 'doc',
            id: 'admin/security/index',
          },
          collapsed: true,
          items: [
            'admin/security/data-processing-storage',
            'admin/security/roles-rbac',
            'admin/security/llm-output-image-allow-list',
            {
              type: 'category',
              label: 'Network Policies',
              link: {
                type: 'doc',
                id: 'admin/security/network-policies/index',
              },
              collapsed: true,
              items: ['admin/security/network-policies/mcp-connect-service'],
            },
          ],
        },
        {
          type: 'category',
          label: 'Update',
          link: {
            type: 'doc',
            id: 'admin/update/update-overview',
          },
          collapsed: true,
          items: [
            {
              type: 'category',
              label: 'Release Notes',
              link: {
                type: 'doc',
                id: 'admin/update/release-notes/release-notes',
              },
              collapsed: true,
              items: [],
            },
            {
              type: 'category',
              label: 'CodeMie Platform',
              link: {
                type: 'doc',
                id: 'admin/update/codemie-platform/codemie-platform',
              },
              collapsed: true,
              items: [
                'admin/update/codemie-platform/update-core-components',
                {
                  type: 'category',
                  label: 'CodeMie Platform Config',
                  link: {
                    type: 'doc',
                    id: 'admin/update/codemie-platform/codemie-platform-config/codemie-platform-config',
                  },
                  collapsed: true,
                  items: [
                    'admin/update/codemie-platform/codemie-platform-config/codemie-platform-config-1.0.0',
                  ],
                },
                'admin/update/codemie-platform/update-image-pull-secret',
              ],
            },
            {
              type: 'category',
              label: '3rd-Party Components',
              link: {
                type: 'doc',
                id: 'admin/update/3rd-party-components/3rd-party-components',
              },
              collapsed: true,
              items: [
                {
                  type: 'category',
                  label: 'Keycloak',
                  link: {
                    type: 'doc',
                    id: 'admin/update/3rd-party-components/keycloak/keycloak',
                  },
                  collapsed: true,
                  items: [
                    {
                      type: 'category',
                      label: 'Keycloak Upgrade',
                      link: {
                        type: 'doc',
                        id: 'admin/update/3rd-party-components/keycloak/keycloak-upgrade/keycloak-upgrade',
                      },
                      collapsed: true,
                      items: [
                        'admin/update/3rd-party-components/keycloak/keycloak-upgrade/keycloak-26-7-to-26-8',
                        'admin/update/3rd-party-components/keycloak/keycloak-upgrade/keycloak-26-6-to-26-7',
                        'admin/update/3rd-party-components/keycloak/keycloak-upgrade/keycloak-26-5-to-26-6',
                        'admin/update/3rd-party-components/keycloak/keycloak-upgrade/keycloak-26-4-to-26-5',
                        'admin/update/3rd-party-components/keycloak/keycloak-upgrade/keycloak-24-to-26',
                      ],
                    },
                    'admin/update/3rd-party-components/keycloak/keycloak-operator-upgrade',
                    'admin/update/3rd-party-components/keycloak/keycloak-database-migration',
                    'admin/update/3rd-party-components/keycloak/keycloak-theme-setup',
                  ],
                },
                'admin/update/3rd-party-components/terraform/terraform-upgrade',
                {
                  type: 'category',
                  label: 'Elasticsearch',
                  link: {
                    type: 'doc',
                    id: 'admin/update/3rd-party-components/elasticsearch/elasticsearch',
                  },
                  collapsed: true,
                  items: [
                    'admin/update/3rd-party-components/elasticsearch/elasticsearch-kibana-upgrade',
                    'admin/update/3rd-party-components/elasticsearch/metrics-index-rotation',
                  ],
                },
                'admin/update/3rd-party-components/fluent-bit/fluent-bit-upgrade',
                'admin/update/3rd-party-components/nats/nats-upgrade',
                'admin/update/3rd-party-components/oauth2-proxy/oauth2-proxy-upgrade',
                {
                  type: 'category',
                  label: 'Envoy Gateway',
                  link: {
                    type: 'doc',
                    id: 'admin/update/3rd-party-components/envoy-gateway/envoy-gateway',
                  },
                  collapsed: true,
                  items: [
                    'admin/update/3rd-party-components/envoy-gateway/ingress-nginx-to-envoy-gateway-migration',
                  ],
                },
              ],
            },
          ],
        },
        {
          type: 'doc',
          id: 'admin/faq',
          label: 'FAQ',
        },
      ],
    },
  ],
};

sidebars.userGuideSidebar = sidebars.mainSidebar;
sidebars.deploymentGuideSidebar = sidebars.mainSidebar;

export default sidebars;
