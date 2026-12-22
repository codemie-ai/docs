# How do I change a project budget total from the SDK?

Use `increase` or `decrease` to add or subtract an amount from a project's budget total by project
name. The platform keeps the existing split across the Platform, CLI and Premium Models categories,
and keeps each category's soft-limit ratio.

```python
client.project_budget_groups.increase("my-project", 500)
client.project_budget_groups.decrease("my-project", 200)
```

Use `set_total` (Node.js: `setTotal`) to replace the total. Pass `categories` as well to replace the
split. Two set-total calls on one project apply in sequence, and the later one stands. Concurrent
increase and decrease calls are both applied.

Changing a budget's total requires budget management to be enabled and the Maintainer role on the
project. A decrease at or above the current total is refused. Remove the budget with `remove` instead.

## Sources

- [Project Budgets in the SDKs](https://codemie-ai.github.io/docs/user-guide/api/project-budgets)
