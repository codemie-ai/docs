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

**Guided Assistant Creation** is a public skill provided by the platform. When it is attached to a chat or an assistant, the user describes the assistant they need. The skill asks only about what is missing, shows a draft the user can revise, and creates the assistant after the user approves it.

```
User: "I need an assistant that answers questions about our Jira tickets"
→ Skill asks which project to use (the default one or another) and what is missing
→ Skill shows a draft: name, model, toolkits, datasources
→ User approves the creation prompt
→ Assistant is created and the skill reports where to find it
```

**Good to know**

- **Approval** - Nothing is created until the user approves the creation prompt. On request, the skill sends one test message to the new assistant, also after approval.
- **Project** - If the user names no project, the skill asks whether to use the default project or another one before it shows a draft. The draft names the target project.
- **Private by default** - The new assistant is shared with the project only on request.
- **Only available parts** - The draft includes only models, toolkits and datasources available to the user in the project. The skill names anything it had to leave out.
- **Credentials** - If a selected toolkit has no integration credentials in the project, the assistant is not created and the skill lists the toolkits to set up.
- **Same name** - If an assistant with the same name already exists in the project, the skill asks whether to rename it or create another one.
- **Workflows** - The creation prompt is not available in workflows, so the skill creates assistants only in a chat.

## Marking Skills as Favorites

You can mark any skill as a favorite for quick access. Click the **Favorite** button (star icon) on a skill card to save it. All favorite skills are available on the **Favorites** page in the left navigation panel, alongside favorite assistants, workflows, and hosted applications.

See [Favorites](../assistants/favorites.md) for full details.

## Getting Started

Ready to create your first skill? Continue to the next guide:

[Create a Skill →](./create-skill.md)

Or explore how to attach skills to assistants:

[Attach Skills to Assistants →](./attach-skills-to-assistants.md)
