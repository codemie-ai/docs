# How do I see which budgets each project has in a cost center in CodeMie?

Open **Settings → Administration → Cost centers management** and select the cost center. The **Linked projects** table has a **Budgets** column that lists the budgets assigned to each project, with the category, spend and limit. Details are shown on hover, in the same way as on the Projects management list.

A project with several budgets lists each one separately, with the budget name next to the category so budgets of the same category can be told apart. A project without budgets stays in the table and shows `-`. If spend cannot be determined, it is shown as unavailable and never as zero.

The column is shown only when the budget management UI is enabled (`viteEnableBudgetManagement`).

## Sources

- [Chargeback and Cost Centers — Budgets per Linked Project](https://docs.codemie.ai/user-guide/budget-management/chargeback-cost-centers#budgets-per-linked-project)
