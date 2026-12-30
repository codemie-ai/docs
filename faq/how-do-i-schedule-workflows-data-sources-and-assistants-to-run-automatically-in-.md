# How do I schedule workflows, Data Sources and assistants to run automatically in CodeMie? Can I set up CRON jobs for CodeMie workflows, Data Source and assistants with custom starting messages? What is the Scheduler credential type and how do I use it? How to provide initial prompts for scheduled workflow executions? CRON expression examples for CodeMie scheduler integrations

Overview  
CRON Scheduler integrations allow you to automatically trigger CodeMie workflows at specified times using cron expressions. You can also provide a starting prompt that will be used as the initial input when the workflow begins execution.

Prerequisites

- Project Admin permissions (for project-level integrations) or user-level access
- An existing workflow that you want to schedule
- Basic understanding of cron expressions

## Setting Up CRON Integration

1. **Navigate to Integrations**
   - Go to **Integrations** and click **+ New Integration**
   - Select **Scope: Project**

2. **Configure integrations Settings**
   - **Project:** Select your target project
   - **Global Integration:** Enable if you want this integrations available across all your projects
   - **Credential Type:** Select **Scheduler**
   - **Alias:** Provide a descriptive name for your integration

3. **Set Up Authentication & Scheduling**
   - **Valid Cron Expression:** Enter your cron schedule (e.g., `0 0 * * MON-FRI` for daily at midnight, weekdays only)
   - Use the "Need help?" link for cron expression guidance
4. **Configure Resource Settings**
   - **Resource Type:** Select **Workflow** (can also be Assistant or Datasource)
   - **Resource:** Search for the workflow by name and select it from the dropdown

5. **Add Starting Prompt (Optional)**
   - In the integrations setup, you can specify a starting prompt
   - This prompt will be used as the initial input when the CRON triggers the workflow
   - Example: "Analyze today's pull requests and generate a summary report"

Cron Expression Examples  
`# Every day at 9:00 AM 0 9 * * * # Every weekday at 6:00 PM 0 18 * * MON-FRI # Every hour during business hours (9-5, weekdays) 0 9-17 * * MON-FRI # Every 15 minutes */15 * * * *`

How Starting Prompts Work

- When the CRON schedule triggers, the workflow begins with your specified starting prompt
- The prompt provides context and initial instructions to the workflow
- If no starting prompt is provided, the workflow will start with its default configuration
- Starting prompts enhance automation accuracy and provide better task context

## Sources

- [Scheduler](https://docs.codemie.ai/user-guide/tools_integrations/tools/scheduler)
