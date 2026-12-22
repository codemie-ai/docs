---
id: project-budgets
title: Project Budgets in the SDKs
sidebar_label: Project Budgets
sidebar_position: 4
pagination_prev: user-guide/api/index
pagination_next: null
---

import EnterpriseFeature from '@site/src/components/EnterpriseFeature';

# Project Budgets in the SDKs

<EnterpriseFeature />

The Node.js and Python SDKs address a project budget by project name. A project has at most one active budget group, which holds one total split across the `platform`, `cli` and `premium_models` categories. The SDK resolves the active group, so no group ID is needed.

The SDK calls run with the caller's own token. The platform decides what the caller may do, and the SDK makes no role checks. Budget management must be enabled for the customer, and the caller must hold the Maintainer role on the project for write operations. See [Project Budgets](../budget-management/project-budgets.md) for the UI behavior and [Access](../budget-management/index.md#access) for the permission matrix.

## Operations

| Operation                   | Node.js                                            | Python                                                     | Purpose                                                   |
| --------------------------- | -------------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------------------- |
| Read the active budget      | `getBudget(project)`                               | `get_budget(project_name)`                                 | Total, duration and each category's limits and reset time |
| Read the member allocations | `getMembers(project)`                              | `get_members(project_name)`                                | Each member's soft and max allocation and sync status     |
| Assign a budget             | `assign(project, input)`                           | `assign(project_name, total_amount, budget_duration, ...)` | Create a budget on a project with none                    |
| Increase the total          | `increase(project, amount)`                        | `increase(project, amount)`                                | Add an amount to the total and keep the split             |
| Decrease the total          | `decrease(project, amount)`                        | `decrease(project, amount)`                                | Subtract an amount from the total and keep the split      |
| Set the total               | `setTotal(project, { total_amount, categories? })` | `set_total(project_name, total_amount, categories=None)`   | Replace the total, or replace the split too               |
| Remove the budget           | `remove(project)`                                  | `remove(project_name)`                                     | Delete the active group                                   |
| Reset the budget            | `resetProjectBudget(project)`                      | `reset_project_budget(project_name)`                       | Run the platform reset and return the updated group       |
| Rebalance the budget        | `rebalanceProjectBudget(project)`                  | `rebalance_project_budget(project_name)`                   | Run the platform rebalance and return the updated group   |

Each write returns the updated `ProjectBudgetGroup`. Its `total_amount` is the new total, and each category's `provider_sync_status` shows a failed provider sync.

## Assigning a Budget

`assign` creates a budget on a project that has no active budget. It takes a total, a duration and one of two ways to split the total:

- `categories`: per-category percentages of the total.
- `category_amounts`: per-category amounts. The total is their sum.

The two forms cannot be combined. The part of the total that is not given to a named category goes to `platform`. Without a split, the whole total goes to `platform`.

```typescript
// Node.js: 30% CLI, the remaining 70% goes to platform
await client.projectBudgetGroups.assign('my-project', {
  total_amount: 2000,
  budget_duration: '30d',
  categories: { cli: 30 },
});
```

```python
# Python: the same split expressed as amounts
client.project_budget_groups.assign(
    "my-project",
    total_amount=None,
    budget_duration="30d",
    category_amounts={"cli": 600},
)
```

:::note
With `category_amounts` the total is the sum of the amounts. Python callers pass `total_amount=None` in this case, because its `total_amount` has no default. Node takes one input object.
:::

The SDK rejects the following before any platform call, with `ProjectBudgetError` of kind `invalid_request` and a message that names the problem:

- named percentages above 100, or leaving nothing for `platform`
- percentages that do not add up to 100 when every category is named
- an unknown category name
- `platform` set to 0
- a non-positive total

Assigning to a project that already has an active budget fails with kind `already_has_budget`. The message points to `increase`, `decrease` or `setTotal`, and the budget is unchanged.

## Changing the Total

`increase`, `decrease` and `setTotal` change the total of an existing budget. The platform rescales the categories, so the SDK does no split arithmetic.

- `increase` and `decrease` keep each category's share of the total and each category's soft-limit ratio. They send the amount as a delta, which the platform applies to the total it reads under the group lock. Two concurrent increases both apply, and none is lost.
- `decrease` with an amount at or above the current total is refused with `invalid_request`. The SDK reads the current total first, then refuses before any write. The message points to `remove`, which deletes the budget.
- `setTotal` sends an absolute total. With `categories` it replaces the whole split, and the platform takes its share for `platform`. Without `categories` it keeps the split and rescales it.

The SDK refuses the following locally with `invalid_request`, and makes no HTTP call:

- an amount that is not a finite number
- an amount or total of zero or less

`increase` and `decrease` round the amount to the cent before they send it. `setTotal` sends the total as given, and the platform refuses a total with more than two decimal places with HTTP 400.

```python
# Python: add 500 to the total and keep the split and soft-limit ratios
group = client.project_budget_groups.increase("my-project", 500)
print(group.total_amount)
```

:::warning
Concurrent `increase` and `decrease` calls on the same project are both applied, so neither is lost. Two concurrent `setTotal` (`set_total`) calls are applied in sequence, and the later one stands: the second call overwrites the total set by the first. A caller that needs to add to or subtract from the total uses `increase` or `decrease` instead. After a lost response, re-read the group with `getBudget` or `get_budget` before sending the request again.
:::

The platform rescale rule for a total-only update, which `increase`, `decrease` and `setTotal` rely on, is:

- Each category keeps its share of the total.
- Each category keeps its soft-limit ratio to its max, so a tuned warning threshold is not lost.
- The platform rejects the update with HTTP 400 when a rescaled amount would break a constraint, such as a member's fixed allocation. The response names the category, and nothing is written.
- When the current split cannot be rescaled, for example because the categories sum to zero or the `platform` category is zero or absent, the platform returns HTTP 400 and asks the caller to send `categories` with the total. Nothing is written.

## Member Allocations, Remove, Reset and Rebalance

`getMembers` and `get_members` return one entry for each member of each category budget. `remove` deletes the active group, and a later read reports that the project has no budget. `resetProjectBudget` and `rebalanceProjectBudget` (Python: `reset_project_budget` and `rebalance_project_budget`) run the platform action and return the updated group. The SDK sets no request timeout on these calls. The latency of reset and rebalance is not measured, and a timed-out request may still have been applied.

## Reading Projects with Spend

`listProjects` and `list_projects` accept two budget filters and one option:

- `has_assigned_budgets` and `budget_category` (`platform`, `cli` or `premium_models`) filter the list to projects with a budget.
- `include_spending` adds each project's spend summary. It is off by default, because the platform computes spend once per reset period for each project on the page, up to 100 projects.

A missing `spending` section means that the platform did not provide it. It is not the same as zero spend, and it cannot be told apart from "no access" or "budget management is off".

## Errors

Budget operations raise `ProjectBudgetError` with these fields: `kind`, `status`, `reason`, `project`, `cause` and, for `assign`, `has_ungrouped_budgets`. `reason` is the platform's message.

| Kind                     | Meaning                                                                                                                                                         |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `invalid_request`        | The SDK or the platform rejected the input. Includes a non-finite amount, an amount or total of zero or less, and a decrease that would remove the whole budget |
| `no_budget`              | The project has no active budget group. The message names the project. If it has per-category budgets outside any group, the message says so                    |
| `already_has_budget`     | `assign` was called on a project with an active budget. `has_ungrouped_budgets` is `true` when the conflict is with a budget outside any group                  |
| `multiple_active_groups` | The platform reports more than one active group for the project                                                                                                 |
| `not_found_at_read_time` | The group was not found when the SDK read it back after a failed create                                                                                         |
| `outcome_unknown`        | A write may have been applied, and the SDK could not confirm it                                                                                                 |
| `unavailable`            | Budget management is off for the customer. The message is "Budget management is not enabled for this customer."                                                 |
| `access_denied`          | The platform refused the call with HTTP 403 for another reason, such as a caller without the Maintainer role                                                    |

A project that does not exist, or that the caller cannot see, raises a not-found error that names the project. In Node this is `NotFoundError`. In Python it is `ProjectBudgetError` with kind `project_not_found`. A misspelt project name is therefore never reported as "no budget".

:::info
A failed `assign` create is never retried. The SDK reads the groups once afterwards and reports one of: created with the response lost, not found at read time, a different budget exists, or outcome unknown. Any 409 on the create is reported as `already_has_budget`, because the platform does not give a code that tells conflicts apart.
:::

## Language Differences

The two SDKs expose the same operations and error kinds, with these differences:

- Python `update()` keeps HTTP 400 and 403 responses as `HTTPError`. Node maps them to `ProjectBudgetError`.
- The Node.js SDK uses camelCase method names. The Python SDK uses snake_case names.
- Python `ProjectListItem.budgets` is `None` when the platform omits it. It was an empty list before.

The full parity table is in the SDK repository under `docs/PARITY.md`.

## See Also

- [Project Budgets](../budget-management/project-budgets.md) — the UI behavior for creating and managing project budgets
- [Budget Management](../budget-management/index.md) — budget types, categories and enforcement
- [Working with the CodeMie API](./index.md) — authentication and the SDK setup
