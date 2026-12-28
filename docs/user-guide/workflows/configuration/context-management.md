---
id: context-management
title: Context Management
sidebar_label: Context Management
pagination_prev: user-guide/workflows/configuration/state-transitions
pagination_next: user-guide/workflows/configuration/advanced-features
sidebar_position: 6
---

# Context Management

## 6. Context Management

Context management is central to CodeMie Workflows, enabling data to flow between states, persist across workflow execution, and provide AI assistants with necessary information.

### 6.1 Context Store

#### What is the Context Store?

The **context store** is a key-value storage system that persists throughout workflow execution. It acts as shared memory that all states can read from and write to. Think of it as a dictionary that travels with the workflow, accumulating and carrying data from state to state.

**Key Characteristics:**

- **Persistent**: Survives across all states in the workflow
- **Accessible**: Any state can read values stored by previous states
- **Mutable**: States can add, update, or remove keys
- **Dynamic**: Supports template variable substitution using `{{key}}` syntax

#### How Data Flows Between States

**Automatic Flow:**

1. **Workflow Initialization**: User input is parsed; if JSON, root keys populate the initial context store
2. **State Executes**: An AI assistant or tool generates output
3. **Output Captured**: The result is captured as a string or structured data
4. **Context Updated**: If `store_in_context: true`, the output is added to context store
5. **Next State Accesses**: Subsequent states can access stored values using `{{variable}}` syntax

**Context Lifecycle:**

- **Before first state**: Context contains variables from user input (if JSON)
- **After each state**: Context grows with new variables from state outputs
- **Throughout workflow**: All states share the same context store

**Example Flow:**

```yaml
# User input: {"user_id": "12345", "department": "engineering"}

states:
  - id: fetch-user-data
    assistant_id: data-fetcher
    task: "Fetch user profile for user ID {{user_id}} from {{department}}"
    # {{user_id}} and {{department}} come from user input
    # Output: {"name": "Alice", "email": "alice@example.com", "role": "admin"}
    next:
      state_id: process-user
      store_in_context: true  # Stores output in context

  - id: process-user
    assistant_id: processor
    task: |
      Process user profile:
      Name: {{name}}
      Email: {{email}}
      Role: {{role}}
      Department: {{department}}

      Generate a personalized welcome message.
    # {{name}}, {{email}}, {{role}} from state output
    # {{department}} from user input
    # All available in context store
    next:
      state_id: end
```

#### Automatic Context Storage

**Initial Context from User Input:**

When a workflow is executed, the initial user input/prompt is automatically parsed and used to populate the context store **before any states execute**. This allows you to pass structured data as input to workflows.

**How It Works:**

```yaml
# User executes workflow with JSON input:
User Input: {"file_path": "/project/main.py", "mode": "analysis", "threshold": 85}

# Before first state executes, context store is populated:
# - file_path: "/project/main.py"
# - mode: "analysis"
# - threshold: 85

# First state can immediately access these values:
states:
  - id: first-state
    task: |
      Analyze file: {{file_path}}
      Mode: {{mode}}
      Quality threshold: {{threshold}}%
```

**Parsing Behavior:**

- **JSON input**: Parsed and all root keys added to context store
- **Plain text input**: Not added to context (only stored in message history)
- **Same parsing logic**: Uses the same intelligent parsing as state outputs (JSON, Python literals, etc.)

**Example Use Cases:**

**Configuration as Input:**

```yaml
# User input: {"config": {"max_items": 10, "format": "json"}, "source": "database"}
# Context: config, source

states:
  - id: fetch-data
    task: "Fetch {{config.max_items}} items from {{source}} in {{config.format}} format"
```

**File Processing:**

```yaml
# User input: {"files": ["a.txt", "b.txt", "c.txt"]}
# Context: files

states:
  - id: process-files
    task: "Process these files"
    next:
      state_id: process-file
      iter_key: files  # Iterate over files from user input
```

**Default Behavior for State Outputs:**

When `store_in_context: true` (the default), state outputs are automatically processed and stored in the context store. The system attempts to parse outputs intelligently:

**Parsing Logic:**

1. **First attempt**: Try to parse as valid JSON using `json.loads()`
2. **Second attempt**: Try Python literal evaluation using `ast.literal_eval()` (supports dictionaries, lists, tuples, strings, numbers, booleans, and None)
3. **Pattern matching**: Search for JSON content wrapped in triple backticks (`json...`) or triple tildes (~~~json...~~~)
4. **Final fallback**: If all parsing fails, store the output as a plain string

**Output Type Handling:**

**Dictionary Output:**

```yaml
# State outputs a dictionary (most common case)
Output: {"status": "success", "count": 42, "items": ["a", "b", "c"]}

# Context store automatically contains all root-level keys:
# - status: "success"
# - count: 42
# - items: ["a", "b", "c"]

# Next state can access any key:
task: "The operation returned {{count}} items with status: {{status}}"
```

**List of Dictionaries Output:**

```yaml
# State outputs a list containing dictionaries
Output: [{"file": "a.txt", "size": 100}, {"file": "b.txt", "size": 200}]

# All dictionaries are merged into context store:
# - file: "b.txt"  (last value wins if keys conflict)
# - size: 200

# Note: If you need to preserve all items, output as a dictionary with a list:
# {"files": [{"file": "a.txt"}, {"file": "b.txt"}]}
```

**Simple List Output:**

```yaml
# State outputs a simple list (strings, numbers, etc.)
Output: ["file1.txt", "file2.txt", "file3.txt"]

# The list is NOT added to context store as individual variables
# Use output_key to access the entire list, or output as a dict:
# {"files": ["file1.txt", "file2.txt", "file3.txt"]}
```

**Plain String Output:**

```yaml
# State outputs plain text (parsing fails)
Output: "The analysis completed successfully with no structured data"

# The entire string is NOT added to context store as variables
# It remains in message history but not accessible via {{variable}}
# To make it accessible, use output_key or have the assistant output JSON
```

**Accessing Unparsed Output:**

If output cannot be parsed as structured data, you have two options:

**Option 1: Use output_key**

```yaml
states:
  - id: generate-text
    assistant_id: writer
    task: "Write a paragraph"
    next:
      state_id: next-state
      output_key: paragraph_text

  - id: next-state
    task: "Use the paragraph: {{paragraph_text}}"
```

**Option 2: Output as JSON**

```yaml
# Have the assistant output structured data
task: |
  Write a paragraph and return as JSON:
  {"paragraph": "your text here"}
# Now accessible as {{paragraph}}
```

**Key Takeaways:**

- ✅ **Dictionary outputs**: All root keys become accessible variables
- ✅ **List of dictionaries**: All dicts merged, keys become accessible (last wins on conflicts)
- ⚠️ **Simple lists**: Not added to context as variables (use output_key or wrap in dict)
- ⚠️ **Plain strings**: Not added to context as variables (use output_key or output as JSON)
- 💡 **Best practice**: Always output structured JSON from assistants for maximum flexibility
- 💡 **Parallel iterations**: Use `append_to_context: true` with `output_key` to collect all iteration results into a list — without it, only the last iteration's value is retained

#### Accessing Context in Templates

**Template Variable Syntax:**

Use `{{variable_name}}` to reference context store values in:

- State task descriptions
- Tool arguments
- System prompts (when resolved dynamically)

**Basic Usage:**

```yaml
task: |
  Process the file: {{file_name}}
  Using configuration: {{config_settings}}
  For user: {{user_id}}
```

**Nested Access:**
If context contains nested structures, you can access nested values:

```yaml
# Context: {"user": {"profile": {"name": "Alice"}}}
task: "Welcome {{user.profile.name}}"
```

**Default Values:**
If a variable doesn't exist, the template renders it as-is (the literal string `{{variable_name}}`). Best practice is to ensure variables exist before referencing them.

**Conditional Logic in Templates:**
While basic `{{variable}}` substitution is supported, complex logic should be handled via conditional transitions or custom nodes with Jinja2 templates.

### 6.2 Context Configuration Options

Context behavior can be fine-tuned per state transition using configuration flags. These flags control what data is stored, what is included in LLM history, and when to clear data.

```yaml
next:
  state_id: next-state
  # Context storage control
  store_in_context: true           # Store output in context store
  include_in_llm_history: true     # Include in message history

  # Context cleanup options
  clear_prior_messages: false      # Clear message history
  clear_context_store: false       # Clear entire context (false | true | "keep_current")
  reset_keys_in_context_store:     # Remove specific keys
    - temp_data
    - intermediate_result
```

#### Context Control Flags

**store_in_context** (boolean, default: `true`)

Controls whether the current state's output is stored in the context store.

- `true`: Output is added to context store and accessible in future states
- `false`: Output is not stored; it won't be accessible via `{{variable}}` syntax

**When to use `false`:**

- The output is not needed by future states
- The output is very large and would bloat the context
- The state's output is only relevant for immediate message history

```yaml
states:
  - id: generate-large-report
    assistant_id: reporter
    task: "Generate detailed 10-page report"
    next:
      state_id: summarize-report
      store_in_context: false  # Don't store the large report
      include_in_llm_history: true  # But do include in LLM history for next state
```

**include_in_llm_history** (boolean, default: `true`)

Controls whether the current state's output is included in the message history sent to AI assistants in subsequent states.

- `true`: Output appears in conversation history for LLMs
- `false`: Output is hidden from LLM context (but can still be in context store)

**When to use `false`:**

- The output contains intermediate data not relevant for LLM reasoning
- You want to reduce token usage for LLM calls
- The output is only needed for template variable substitution

```yaml
states:
  - id: fetch-database-ids
    tool_id: db-query
    task: "Fetch all user IDs"
    # Output: {"ids": [1, 2, 3, 4, 5, ... 1000]}
    next:
      state_id: process-users
      store_in_context: true       # Store IDs for iteration
      include_in_llm_history: false  # Don't show raw IDs to LLM
```

**append_to_context** (boolean, default: `false`)

Controls whether the current state's output is appended to an existing list in the context store rather than overwriting it.

- `true`: Output is accumulated — the value under `output_key` in the context store grows into a list across multiple executions (most useful with `iter_key` iterations)
- `false` (default): Output overwrites the previous value under the same key

**When to use `true`:**

- Collecting results from all parallel `iter_key` iterations into a single list
- Any scenario where multiple states write to the same key and all values must be preserved

**Requirements and constraints:**

- Use together with `output_key` to specify which context key accumulates the results
- When `append_to_context: true`, the top-level state key (set by `output_key`) is **not** written — read the accumulated list from the context store only via `{{output_key}}`
- Has no effect when `store_in_context: false`

```yaml
states:
  - id: process-item
    assistant_id: processor
    task: "Analyze {{task}} and return a result object"
    next:
      state_id: aggregate
      output_key: results
      append_to_context: true  # Each parallel branch appends; context_store["results"] = [r1, r2, r3]

  - id: aggregate
    assistant_id: aggregator
    task: "Summarize all results: {{results}}"
    # {{results}} contains the full list from every iteration
```

**clear_prior_messages** (boolean, default: `false`)

Clears all prior messages from the message history, creating a "fresh start" for the LLM context.

- `true`: All previous messages are removed; LLM starts with clean slate
- `false`: Full conversation history is maintained

**When to use `true`:**

- Starting a new logical phase of the workflow
- Previous context is no longer relevant
- Reducing token usage by discarding old messages
- Avoiding context window limits

```yaml
states:
  - id: complete-phase-1
    assistant_id: assistant-1
    task: "Complete phase 1 tasks"
    next:
      state_id: start-phase-2
      clear_prior_messages: true  # Fresh start for phase 2

  - id: start-phase-2
    assistant_id: assistant-2
    task: "Begin phase 2 with fresh context"
    # This assistant doesn't see phase 1's message history
    next:
      state_id: end
```

**clear_context_store** (boolean | string, default: `false`)

Controls context store clearing behavior after this state executes.

**Supported values:**

- `false` (default): Don't clear context store, merge new values with existing context
- `true`: Clear entire context store (all keys removed, including new values from this state)
- `"keep_current"`: Keep only new values from this state, discard all previous context

**When to use `true`:**

- Starting a completely new workflow phase
- Preventing data leakage between workflow sections
- Freeing memory in long-running workflows
- You don't need any context (including current state output) in subsequent states

**When to use `"keep_current"`:**

- You want a fresh context but still need the current state's output
- Starting a new phase but need to carry forward only the current results
- Preventing context bloat while preserving essential new data
- Useful when previous context is irrelevant but current output is needed

**Example: Complete Clear (`true`)**

```yaml
states:
  - id: cleanup-phase
    assistant_id: cleaner
    task: "Finalize current phase"
    next:
      state_id: new-phase
      clear_context_store: true  # Remove ALL context (including current output)

  - id: new-phase
    assistant_id: processor
    task: "Start fresh with no prior context"
    # No variables available from previous states
    next:
      state_id: end
```

**Example: Keep Current (`"keep_current"`)**

```yaml
states:
  - id: summarize-phase
    assistant_id: summarizer
    task: "Summarize all previous analysis"
    # Outputs: {"summary": "...", "key_findings": [...]}
    next:
      state_id: new-phase
      clear_context_store: "keep_current"  # Keep only summary and key_findings
      store_in_context: true

  - id: new-phase
    assistant_id: processor
    task: "Work with {{summary}} and findings"
    # Has access to: summary, key_findings
    # Does NOT have access to: all previous context from earlier states
    next:
      state_id: end
```

**Comparison: `true` vs `"keep_current"`**

```yaml
# Scenario: State outputs {"result": "success", "data": [1,2,3]}
# Previous context: {"old_key": "old_value"}

# With clear_context_store: true
# → Context after state: {} (empty, everything cleared)

# With clear_context_store: "keep_current"
# → Context after state: {"result": "success", "data": [1,2,3]} (only new values)

# With clear_context_store: false (default)
# → Context after state: {"old_key": "old_value", "result": "success", "data": [1,2,3]} (merged)
```

**Combining `true` with `output_key`**

Setting `clear_context_store: true` together with an explicit `output_key` on the same transition is supported and does not fail. After the transition, the context holds only the key named by `output_key`, and all other keys are cleared. The standalone behavior of `true` and `output_key` described above is unchanged; this applies only when `output_key` is set.

**reset_keys_in_context_store** (list of strings, default: `null`)

Removes specific keys from the context store while preserving all other keys. Provides granular control over context cleanup.

- Specify keys to remove as a list
- Keys that don't exist are silently ignored
- More selective than `clear_context_store`

**When to use:**

- Removing temporary data no longer needed
- Cleaning up intermediate results
- Preventing specific variables from accumulating

```yaml
states:
  - id: process-with-temp-data
    assistant_id: processor
    task: "Process data using temporary variables"
    # Uses: temp_file_path, temp_config, final_result
    next:
      state_id: finalize
      reset_keys_in_context_store:
        - temp_file_path   # Remove temporary file path
        - temp_config      # Remove temporary config
      # final_result is preserved
```

#### Configuration Combinations

**Pattern 1: Store but Don't Show to LLM**

```yaml
next:
  store_in_context: true
  include_in_llm_history: false
```

Use case: Store data for template substitution but don't clutter LLM context.

**Pattern 2: Show to LLM but Don't Store**

```yaml
next:
  store_in_context: false
  include_in_llm_history: true
```

Use case: LLM needs to see output for context, but you don't need it for variable substitution.

**Pattern 3: Complete Fresh Start**

```yaml
next:
  clear_prior_messages: true
  clear_context_store: true
```

Use case: Starting a completely new workflow phase with no carried context.

**Pattern 4: Selective Cleanup**

```yaml
next:
  store_in_context: true
  reset_keys_in_context_store:
    - iteration_counter
    - temp_result
```

Use case: Store current output but remove specific temporary variables.

**Pattern 5: Fresh Start with Current Output**

```yaml
next:
  store_in_context: true
  clear_context_store: "keep_current"
  clear_prior_messages: true
```

Use case: Start a new workflow phase with a clean slate but preserve the current state's output for the next phase. Useful for multi-phase workflows where each phase needs only the summary from the previous phase.

**Pattern 6: Context Reset Between Iterations**

```yaml
next:
  state_id: process-item
  clear_context_store: "keep_current"
  iter_key: items
```

Use case: When iterating over items, prevent context from accumulating across iterations. Each iteration gets only the current item, not data from previous iterations.

**Pattern 7: Accumulate All Iteration Results Into a List**

```yaml
next:
  state_id: aggregate
  iter_key: items
  output_key: all_results
  append_to_context: true
```

Use case: When iterating in parallel and you need to collect every branch's output into a single list. Without `append_to_context: true`, only the last branch's value is kept (last-value-wins). With it, `context_store["all_results"]` contains a list with one entry per iteration.

**Pattern 8: Full Reset With an Explicit Output Key**

```yaml
next:
  state_id: next-phase
  clear_context_store: true
  output_key: phase_result
```

Use case: Start a fresh phase while keeping only the named output key.

### 6.3 Dynamic Value Resolution

Dynamic value resolution enables you to use context store values throughout your workflow configuration using template syntax.

#### Basic Template Syntax

**Simple Variable Substitution:**

```yaml
task: |
  Process user {{user_id}} with email {{user_email}}
```

When the state executes, `{{user_id}}` and `{{user_email}}` are replaced with actual values from the context store.

**Example:**

```yaml
# Context store contains:
# - user_id: "12345"
# - user_email: "alice@example.com"

# Resolved task becomes:
task: |
  Process user 12345 with email alice@example.com
```

#### Using Dynamic Values in Different Locations

**1. State Task Descriptions**

```yaml
states:
  - id: process-data
    assistant_id: processor
    task: |
      Analyze file: {{file_path}}
      Using configuration: {{config_name}}
      Expected format: {{data_format}}
```

**2. Tool Arguments**

```yaml
states:
  - id: call-api
    tool_id: api-tool
    tool_args:
      endpoint: "{{api_endpoint}}"
      user_id: "{{user_id}}"
      auth_token: "{{auth_token}}"
```

**3. Conditional Expressions**
Variables in conditional expressions are accessed **without** `{{}}`:

```yaml
next:
  condition:
    expression: "user_role == 'admin'"  # No {{}} here
    then: admin-path
    otherwise: user-path
```

**4. Iterative Transitions**

```yaml
# Context store contains: {"files": ["a.txt", "b.txt", "c.txt"]}

next:
  state_id: process-file
  iter_key: files  # Extracts the list from context
```

#### Enable Dynamic Resolution

By default, dynamic value resolution is **disabled** for task descriptions. For additional control:

**resolve_dynamic_values_in_prompt** (state-level)

```yaml
states:
  - id: my-state
    assistant_id: my-assistant
    task: "Process {{data}}"
    resolve_dynamic_values_in_prompt: true  # Explicitly enable
```

**resolve_dynamic_values_in_response** (tool-level)

```yaml
tools:
  - id: my-tool
    tool: tool-method
    resolve_dynamic_values_in_response: true
    # Process variables in tool output before storing
```

**resolve_dynamic_values_in_arguments** (MCP server-level)

```yaml
mcp_servers:
  - name: my-server
    resolve_dynamic_values_in_arguments: true
    config:
      args:
        - "{{project_path}}"
        - "{{config_file}}"
```

#### How Dynamic Resolution Works

When dynamic resolution is enabled, the system intelligently resolves variable references in the correct order, even when variables reference other variables. This happens automatically behind the scenes.

**Where Values Come From:**

The resolution process works with values from the **context store**, which accumulates data from multiple sources throughout workflow execution:

- **User Input**: When you start a workflow with JSON input, all root-level keys are automatically added to the context store

  ```yaml
  # Input: {"user_id": "123", "mode": "fast"}
  # Context now contains: user_id, mode
  ```

- **State Outputs**: Each state that executes with `store_in_context: true` adds its output to the context store
  ```yaml
  # State outputs: {"name": "Alice", "email": "alice@example.com"}
  # Context now also contains: name, email
  ```

All these values merge together in the context store, and dynamic resolution can reference any of them using the `{{variable}}` syntax.

**Important Note**: Intermediate resolved values created during resolution are NOT stored back to the context store. They exist only temporarily within the resolution operation to help resolve dependencies.

**Resolution Process:**

1. **Dependency Detection**: The system identifies which variables reference other variables by analyzing the template patterns (e.g., `{{variable_name}}`).

2. **Smart Ordering**: Variables are resolved in dependency order - base variables first, then variables that reference them, and so on. This ensures that when a variable like `{{summary}}` references `{{data}}`, the system resolves `{{data}}` first.

3. **Multi-Level Resolution**: Variables can form chains where variable A references variable B, which references variable C. The system resolves the entire chain automatically, starting from the deepest dependency.

4. **Circular Dependency Protection**: If two variables reference each other (A references B, B references A), the system detects this and handles it gracefully to prevent infinite loops. In such cases, it uses the original variable values and logs a warning.

**Example:**

```yaml
# Context store contains:
# base: "hello"
# middle: "{{base}} world"
# final: "{{middle}}!"

# You want to resolve the value of 'final' in a tool argument:
# tool_args:
#   message: "{{final}}"

# Resolution process:
# 1. Sees that 'final' ("{{middle}}!") depends on 'middle'
# 2. Temporarily resolves 'middle' ("{{base}} world") → "hello world"
# 3. Uses that to resolve 'final' ("{{middle}}!") → "hello world!"
# 4. Returns: tool_args.message = "hello world!"
# 5. Intermediate value (middle="hello world") is discarded, not stored
```

**Key Behaviors:**

- Variables can reference multiple other variables: `"{{var1}} and {{var2}}"`
- Resolution depth is limited to 10 levels to prevent performance issues
- Non-string values (numbers, booleans, objects) are passed through unchanged
- If a variable can't be resolved, it remains as the template pattern (e.g., `{{unknown}}` stays as-is)

**Disabling Resolution:**
If you need the literal template text without resolution (for example, to pass templates to another system), set the resolution flag to `false`.

#### Advanced: Accessing Nested Data

When a state outputs nested JSON structures, the **entire nested structure** is preserved in the context store under its root key. You can then access nested values using **Jinja2 dot notation**.

**How It Works:**

```yaml
# State outputs nested JSON:
Output: {
  "user": {
    "profile": {
      "name": "Alice",
      "email": "alice@example.com"
    },
    "preferences": {
      "theme": "dark"
    }
  }
}

# Context store contains:
# - user: {"profile": {"name": "Alice", "email": "alice@example.com"}, "preferences": {"theme": "dark"}}
#   (entire nested structure stored under "user" key)

# Access nested values using Jinja2 dot notation:
task: |
  Welcome {{user.profile.name}}
  Your email: {{user.profile.email}}
  Theme: {{user.preferences.theme}}
```

**Important Notes:**

- **Root-level keys only**: Only top-level keys from JSON output become context store keys
- **Nested structures preserved**: The values can be complex nested objects/arrays
- **Jinja2 resolution**: Template rendering uses Jinja2, which supports dot notation for nested access
- **Alternative: Flatten at source**: For simpler access, have assistants output flat structures:
  ```yaml
  # Easier to work with:
  Output: {"user_name": "Alice", "user_email": "alice@example.com", "user_theme": "dark"}
  # Direct access: {{user_name}}, {{user_email}}, {{user_theme}}
  ```

**Working with Arrays:**

```yaml
# State outputs array in nested structure:
Output: {"files": [{"name": "a.txt", "size": 100}, {"name": "b.txt", "size": 200}]}

# Context store contains:
# - files: [{"name": "a.txt", "size": 100}, {"name": "b.txt", "size": 200}]

# Access array elements:
task: |
  First file: {{files[0].name}} ({{files[0].size}} bytes)
  Second file: {{files[1].name}} ({{files[1].size}} bytes)

# Or iterate in Jinja2 (when used in custom nodes with output_template):
{% for file in files %}
  - {{file.name}}: {{file.size}} bytes
{% endfor %}
```

**Best Practices:**

- ✅ **Use flat structures** when possible for simpler variable access
- ✅ **Use nested structures** when you need to group related data
- ✅ **Use descriptive root keys** like `user_data`, `analysis_results`, `config_settings`
- ⚠️ **Be careful with depth**: Deep nesting like `{{a.b.c.d.e}}` can fail if any intermediate key is missing

#### Best Practices for Context Management

**1. Use Meaningful Variable Names**

```yaml
# Good
{{user_email}}, {{file_path}}, {{analysis_result}}

# Avoid
{{x}}, {{data}}, {{result}}
```

**2. Document Context Dependencies**

```yaml
states:
  - id: process-user
    # Requires: user_id, user_email from previous state
    assistant_id: processor
    task: "Process {{user_id}}"
```

**3. Clean Up Temporary Data**

```yaml
next:
  state_id: next-state
  reset_keys_in_context_store:
    - temp_file
    - iteration_index
```

**4. Avoid Context Bloat**

```yaml
# Don't store large outputs unnecessarily
next:
  store_in_context: false  # If not needed later
```

**5. Use Conditional Cleanup**

```yaml
# Clear context between major workflow phases
next:
  clear_prior_messages: true  # Start fresh
  reset_keys_in_context_store: [temp_data, cache]
```

## Execution Metadata

A workflow can expose its own run to its steps, for example so that a tool can post a link to the execution page together with the token usage and cost of the run.

### Enable the Metadata

The metadata is off by default. It is enabled per workflow in either of two ways:

- **Visual editor**: open **Workflow Config**, go to the **Advanced** tab, expand **Execution** and turn on **Expose execution metadata**.
- **YAML**: set the top-level key:

```yaml
expose_codemie_execution: true
```

Both views stay synchronized. When the switch is turned off, the key is removed from the YAML.

When enabled, the reserved name `codemie_execution` is resolved each time a step runs. It is not stored in the context store, so it survives `clear_context_store`, iteration filters and resume. It is referenced with an explicit template only, for example `{{codemie_execution.url}}`. An argument that is merely named `codemie_execution` is not bound automatically.

### Where the Metadata Resolves

`codemie_execution` is available only where templates are already resolved:

| Location                                                                      | Condition                                              |
| ----------------------------------------------------------------------------- | ------------------------------------------------------ |
| Assistant state `task`                                                        | `resolve_dynamic_values_in_prompt: true` on the state  |
| Tool arguments (including `input_key` mode)                                   | None                                                   |
| MCP server `args`, `url`, `command` and `headers`, for an assistant or a tool | None                                                   |
| Tool response                                                                 | `resolve_dynamic_values_in_response: true` on the tool |
| Transform node, `template` mappings                                           | None. Other mapping types do not see the metadata      |

In MCP server settings, templates can also read context store values. `url`, `command` and `headers` can additionally read the environment variables of the server, and `headers` can read `{{user.name}}`. The form with spaces, `{{ name }}`, is accepted in the same way as `{{name}}`. A name without a value is replaced with an empty string. When no values are available at all, the text stays as written.

### Identity Fields

| Field          | Value                                                                                                                                                                                                 | When current                                                                                                                                                      |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `execution_id` | Id of this run. A sub-workflow sees its own id                                                                                                                                                        | Live, read on each access                                                                                                                                         |
| `workflow_id`  | Id of the workflow                                                                                                                                                                                    | Live                                                                                                                                                              |
| `url`          | Link to the execution page: `<FRONTEND_URL>/workflows/<workflow_id>/workflow-executions/<execution_id>`                                                                                               | Live                                                                                                                                                              |
| `status`       | Current execution status: `In Progress`, `Not Started`, `Interrupted`, `Failed`, `Succeeded`, `Aborted`, `AUTHENTICATION_REQUIRED`, `RECOVERING` or `NEEDS_TRIAGE`. A running step sees `In Progress` | Live                                                                                                                                                              |
| `usage`        | Usage of the run so far. Absent when no usage could be read                                                                                                                                           | One snapshot per step, taken once before the step runs. A tool response with `resolve_dynamic_values_in_response: true` may add prices to it, but never new calls |

:::note
`FRONTEND_URL` must point at the real UI, because the link uses the UI route of a workflow execution.
:::

### Usage

The usage snapshot is taken once before a step starts. Every template of one step sees the same figures, and a later step sees newer ones. The response of a tool with `resolve_dynamic_values_in_response: true` may add prices to the snapshot, but never new calls. Usage that is not recorded is `null`, never `0`. `usage` is absent when nothing could be read, for example when no usage is recorded yet and no child has finished.

| Field                                           | Meaning                                                                                                                                                                               |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input_tokens`, `output_tokens`, `total_tokens` | Tokens of this execution plus finished child executions                                                                                                                               |
| `llm_calls`, `tool_calls`                       | Calls of this execution plus finished children. A tool call counts when attempted                                                                                                     |
| `cost`                                          | Known cost in USD up to this step, including finished children. Read together with `cost_status`                                                                                      |
| `cost_status`                                   | `complete`, `pending` or `unavailable`                                                                                                                                                |
| `known_cost`                                    | Same figure as `cost`, named for use next to `cost_note`                                                                                                                              |
| `cost_note`                                     | Text only when `cost_status` is `unavailable`: `Full cost is unavailable.` or `Known spend: $<cost>. Full cost is unavailable.`. Otherwise `null`                                     |
| `models`                                        | List of `llm_model`, `input_tokens`, `output_tokens`, `calls`, `cost` and `cost_pending` for **this execution only**. It does not sum to the totals when children contribute          |
| `own`                                           | The same figures for this execution alone, or `null` when its usage is unknown                                                                                                        |
| `children`                                      | One line per finished direct child, oldest first: `execution_id`, `name`, token and call counts, `cost` and `cost_status`. Descendants of a child are rolled into its line            |
| `children_complete`                             | `false` when a child lookup failed, a child finished without recorded usage, or the lineage was cyclic                                                                                |
| `breakdown_partial`                             | `true` when children contribute, when `children_complete` is `false`, or when the stored model breakdown is partial, including a recovered price that cannot be attributed to a model |

### Child Executions (Roll-Up)

Totals include the usage of [sub-workflows](../subworkflows.md) once they have finished. Only finished children (`Succeeded`, `Failed` or `Aborted`) are counted. A running or interrupted child appears after it finishes. The `children` list shows one line per direct child, and the model breakdown of a child is not exposed.

### Cost Status

| `cost_status` | Meaning                                                                                                                                                                     |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `complete`    | Every call has a price                                                                                                                                                      |
| `pending`     | At least one call has no price yet, because the price reaches the spend log after the call. `cost` is the known subtotal                                                    |
| `unavailable` | The spend log cannot answer for some call, a part of the run is unknown, or the child list is incomplete. The total is never presented as complete; `cost_note` explains it |

When several states apply across the execution and its children, the order of precedence is `pending`, then `unavailable`, then `complete`. For example, when part of a run is `unavailable` and a call is still waiting for its price, the status is `pending`. Once that call is priced, the status becomes `unavailable`, never `complete`.

Calls made while LiteLLM usage tracking is off (`LLM_PROXY_TRACK_USAGE=false`) are `unavailable` from the start. They are not waiting for a price and are not counted as unpriced calls.

- **Usage snapshot vs final record**: a figure read inside a running step is a snapshot of the cost up to that step, and a report saved by a step (for example a posted comment) stays a snapshot. A `pending` figure is not updated afterwards in the value the step sees. If the price settles, it is reflected in the execution record shown on the execution page. Some costs remain `unavailable`, and the execution record does not make them complete.
- **Pause and resume**: calls left unpriced before a pause or restart stay `pending` after the run resumes. Once no call is waiting for a price, the total is final, unless a part of the run is `unavailable`.
- **Model breakdown**: a recovered price is added to the total and to its model, and `cost_pending` is cleared per model. When a price cannot be attributed to a model, only the total is updated and `breakdown_partial` is `true`.
- **Price source**: without LiteLLM, cost is a list-price figure from the local price table. With LiteLLM, it comes from the spend log. A missing price is never estimated.
- **Settling before a step**: when the templates of a step reference `codemie_execution.usage` (or the whole `codemie_execution` object), the platform first asks the spend log for missing prices of the run and adds the figures it receives. The wait is bounded (30 seconds by default). When a price has still not arrived, the step continues with the known subtotal and `pending`. Steps that use only the identity fields trigger no such read. Dynamic content such as `current_task`, tool results, user input and context-store values is not scanned for such references. In a step whose static templates do not reference `usage`, this content finds no `usage` at all, while the identity fields stay available. In a step that does reference it, this content sees the snapshot taken before the step. The exception is the response of a tool with `resolve_dynamic_values_in_response: true`: it can read `usage`, with the figures of the step start and the prices read before the response is rendered.

### Name Collision

If the user input of a run has a top-level `codemie_execution` key, that value is kept for the whole run and the metadata is unavailable under that name. A warning is written to the execution log and the run continues.

### Example: GitLab Merge Request Comment

A transform step builds the comment text with wording for each `cost_status`, and a `gitlab` tool step posts it to a merge request through the GitLab [create merge request note](https://docs.gitlab.com/api/notes/#create-a-merge-request-note) API (`POST /projects/:id/merge_requests/:merge_request_iid/notes`, required body field `body`).

```yaml
expose_codemie_execution: true
tools:
  - id: gitlab_comment
    tool: gitlab
    integration_alias: <your-git-integration-alias>
custom_nodes:
  - id: build_comment
    custom_node_id: transform_node
    config:
      input_source: context_store
      mappings:
        - output_field: comment_body
          type: template
          template: |
            CodeMie execution: {{ codemie_execution.url }}
            {% if codemie_execution.usage %}Tokens: {{ codemie_execution.usage.total_tokens }}
            LLM calls: {{ codemie_execution.usage.llm_calls }}
            Tool calls: {{ codemie_execution.usage.tool_calls }}
            {% if codemie_execution.usage.cost_status == 'pending' %}Cost: pending (snapshot); if the price settles, it is reflected in the execution record{% elif codemie_execution.usage.cost_status == 'unavailable' %}Cost: {{ codemie_execution.usage.cost_note }}{% else %}Cost: ${{ codemie_execution.usage.cost }}{% endif %}{% else %}Usage: not available yet, see the execution page{% endif %}
states:
  - id: build_comment
    custom_node_id: build_comment
    next:
      state_id: post_comment
  - id: post_comment
    tool_id: gitlab_comment
    tool_args:
      query: '{"method": "POST", "url": "/api/v4/projects/123/merge_requests/45/notes", "method_arguments": {"body": {{ comment_body | tojson }}}}'
    next:
      state_id: end
```

Notes on the example:

- `123` (project id) and `45` (merge request IID) are placeholders. They must be replaced with real values, or rendered from the context store in the same way as `comment_body`.
- `integration_alias` must be set to the alias of the GitLab integration. It pins the call to that integration, so the wrong GitLab integration is not used when several are available.
- `query` is a JSON string, and the body is inserted with `| tojson`. A `query` written as a nested YAML mapping is passed to the tool unchanged, so `{{ ... }}` inside it is not rendered. Conditional text is therefore built in the transform step, where `template` mappings are rendered.
- `codemie_execution.usage` can be absent, so the template checks it first and falls back to a short line.
- The example needs `expose_codemie_execution: true`. With `false` (the default), `codemie_execution` is not bound, and using it in the transform node fails the step with an error. In a template shared by several workflows, the whole body can be guarded with `{% if codemie_execution is defined %}...{% else %}Usage: not available{% endif %}`.
- The `gitlab` tool does not raise on an HTTP error. It returns a string such as `HTTP: POST /api/v4/projects/123/merge_requests/45/notes -> 201 Created {...}`, and a `401` or `403` comes back the same way (`... -> 401 Unauthorized ...`), so the step succeeds even though nothing was posted. The result must be checked for `201 Created` instead of treating a finished step as a posted comment.
- Because the transform step references `codemie_execution.usage`, missing prices are read from the spend log first, so the comment more often shows a final figure. When a price has still not arrived, the comment shows `pending`. The comment is a snapshot: a price that settles later is reflected in the execution record, not in the posted comment. A cost that is `unavailable` stays unavailable, and the comment shows `cost_note`.
- The call is a write (`POST`), so the host's tool-call confirmation rules apply. The `gitlab` tool adds the GitLab token itself.

---
