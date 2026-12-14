---
id: skills-overview
title: Skills Overview
sidebar_label: Overview
pagination_prev: user-guide/skills/skills-index
pagination_next: user-guide/skills/create-skill
sidebar_position: 1
---

# Skills Overview

Skills are reusable sets of instructions designed to make AI assistants smarter and more efficient by automating common tasks, sharing knowledge, and eliminating repetitive prompts.

## What are Skills?

Skills enable users to:

- **Create reusable instructions** - Define focused, task-specific guidance that can be applied across multiple assistants
- **Share knowledge** - Distribute best practices, guidelines, and standardized procedures across projects or teams
- **Eliminate redundancy** - Avoid duplicating instructions in system prompts for every assistant
- **Enable collaboration** - Ensure everyone benefits from consistent approaches without extra setup
- **Build modular AI** - Compose assistants from focused, reusable capabilities

## Skill Activation

Skills can be activated in multiple ways:

**1. Automatic Loading (Assistant-level)**

When a skill is attached to an assistant, it loads automatically based on relevance to the user's request.

```
User: "Create a draft story for the new feature"
→ Assistant detects "JIRA Ticket Structure" skill is relevant
→ Skill loads automatically
→ Assistant applies ticket formatting guidelines
```

**2. Dynamic Attachment (Chat-level)**

Skills can be added to individual chats without modifying the assistant itself.

```
User adds "Find Duplicate Tickets" skill to current chat
→ Skill attaches to this conversation only
→ Loads on-demand when relevant
→ Other chats with same assistant remain unaffected
```

**3. Workflow Assistant Configuration (YAML-level)**

Skills can be embedded directly into virtual assistants defined in workflow YAML.

```
Workflow YAML defines an assistant with a skills list
→ Assistant loads configured skills during workflow execution
→ Skill usage is logged in execution history
→ Other assistants and workflows are unaffected
```

**4. Marketplace Discovery**

Public skills can be discovered and attached from the Skills Marketplace.

## Guided Assistant Creation

**guided-assistant-creation** is a public skill provided by the platform (project `codemie`). When the skill is attached to a chat or an assistant, a user describes the assistant they need, and the skill creates it step by step.

**How it works**

1. **Interview** - The skill asks which project the assistant belongs to, then asks only about essentials the user has not given yet (purpose, model, toolkits, datasources). It does not invent a purpose.
2. **Draft** - Before showing a draft, the skill checks it against the chosen project (see **Unavailable parts**). It then shows a readable draft of the assistant, which the user can revise.
3. **Confirmation** - Before the assistant is created, the platform shows an explicit approval prompt. Nothing is created until the user approves it. The same applies to a test run.
4. **Create and report** - The skill creates the assistant, reports the result and links to it (or says where to find it when no link is available).
5. **Test (optional)** - On request, it sends one test message to the new assistant through `test_assistant` and shows the answer.

**Good to know**

- **Private by default** - The new assistant is not shared. It is shared with the project only on request in the conversation. The skill does not publish to the Marketplace.
- **Missing toolkit credentials** - If a selected toolkit has no valid integration credentials, the assistant is **not** created. The skill lists the toolkits with missing credentials. After the integrations are added, the request can be repeated.
- **Duplicate names** - The platform allows several assistants with the same name. If an assistant with that name already exists in the project and the user can see it (including one a teammate shared with the project), the skill warns about it and asks whether to rename or continue. On continue, the draft and the confirmation show the ids of the existing assistants the new one is created alongside. A second assistant is never created silently.
- **Unavailable parts** - The skill checks the draft before showing it. If a toolkit, a tool, a category, a skill or the model is not available to the user, or a datasource is not visible to the user in the project, the skill names the missing parts and shows a reduced draft without them. Toolkits without credentials in the project are named as well. If the credential check cannot run, the skill says so and offers to try again. Nothing is dropped silently: if a part becomes unavailable after the draft was approved, nothing is created and the skill offers a new reduced draft.
- **Integration check** - A successful result states that the integration check passed. If the check cannot run, for example during a temporary database problem, nothing is created.
- **Chat engine** - Creation needs the approval prompt. A chat on an engine or model without tool confirmation cannot show it, so nothing is created and the skill asks to switch to a model that supports it.
- **Partial failure** - If the assistant is created but some parts could not be applied, the skill states exactly what exists and what was not applied. The assistant should be checked before a retry, because a retry creates a second assistant. If a failed save left a half-created assistant behind, the skill reports its id so it can be deleted.
- **No direct link** - On installations without a configured public address, the result carries no link. The skill then says: "No direct link is available. Open the assistant by name under your project's Assistants list."
- **Test run** - One exchange, only on request, after approval.
- **Projects** - The assistant is created only in a project the user belongs to. Platform administrators and maintainers can also use an existing project they are not a member of. A mistyped project name creates nothing; the skill lists the user's projects instead.
- **Refusals** - The skill stops and explains the reason if the user has no access to the project, the chosen model is not allowed, or a setting is not allowed in the project. These checks are the same as for creating an assistant in the UI.

## Marking Skills as Favorites

You can mark any skill as a favorite for quick access. Click the **Favorite** button (star icon) on a skill card to save it. All favorite skills are available on the **Favorites** page in the left navigation panel, alongside favorite assistants and workflows.

See [Favorites](../assistants/favorites.md) for full details.

## Getting Started

Ready to create your first skill? Continue to the next guide:

[Create a Skill →](./create-skill.md)

Or explore how to attach skills to assistants:

[Attach Skills to Assistants →](./attach-skills-to-assistants.md)
