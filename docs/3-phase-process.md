# The Automation Lifecycle: A 3-Phase Process

To ensure consistency and data integrity, every automation follows a mandatory three-phase lifecycle. This ensures that we "measure twice and cut once." No automation proceeds to production without completing all three phases.

**For detailed guides:**
- **Phase 1:** See [intake-to-artifacts.md](./intake-to-artifacts.md) for detailed mapping of requirements to artifacts
- **Phase 2:** See [prompts/agent-workflow.md](../prompts/agent-workflow.md) for the 4-Step Protocol and implementation details
- **Phase 3:** Use [templates/validation-checklist-template.md](../templates/validation-checklist-template.md) for the validation checklist

---

## Phase 1: Intake & Documentation (The Blueprint)

**Goal:** Capture 100% of the task requirements and data dependencies before a single line of code is written.

### The Golden Rule

**Do not move to the Build phase until the task is confirmed by the user and the documentation is complete. No assumptions are allowed.**

### Key Inputs Required

Before proceeding to Phase 2, you must have:
- **Objective:** What is the business goal?
- **Input/Output variables:** What data goes in and comes out?
- **USoT data sources:** Which storage nodes and entities will be used? (Must be mapped to `storage-map.yaml`)
- **Verification rules:** How do we know the data is current and valid?
- **Triggers:** What starts the automation? (EVENT, SCHEDULE, or MANUAL)
- **Logic:** Step-by-step process flow
- **Hard constraints:** What must never happen?
- **Failure protocols:** What to do when data is missing or logic fails?

### Outputs (Artifacts Created)

1. **Task Definition** (`task-definition.md`) — The "What"
   - Location: `Test/{task_id}/task-definition.md` (relative to automations library root)
   - Template: `templates/task-definition-template.md`
   - Contains: Metadata, Purpose, Data Integration, Execution Logic, Output Specification

2. **Task Manifest** (`manifest.yaml`) — The "Technical Map"
   - Location: `Test/{task_id}/manifest.yaml` (relative to automations library root)
   - Template: `templates/task-manifest-template.yaml`
   - Contains: task_id, storage_dependencies, failure_protocol

3. **Mapping to Storage Registry**
   - All data sources must be mapped to `storage-map.yaml` and `data-dictionary.md`
   - Ensure entities exist in storage-map and data-dictionary before proceeding

### Detailed Guide

For step-by-step instructions on mapping requirements to artifacts, see **[intake-to-artifacts.md](./intake-to-artifacts.md)**.

### Phase 1 Checklist

- [ ] Task requirements captured (all 7 sections from intake)
- [ ] Task folder created in `Test/{task_id}/` (relative to automations library root)
- [ ] Task definition created and complete
- [ ] Manifest created with all storage_dependencies declared
- [ ] All data sources mapped to storage-map.yaml
- [ ] All entities verified in data-dictionary.md
- [ ] User has confirmed and approved the documentation

**Only proceed to Phase 2 when all Phase 1 items are complete.**

---

## Phase 2: Implementation (The Build)

**Goal:** Implement the automation following the 4-Step Protocol and framework constraints.

### The Procedure

During this phase, the developer or AI must follow the **4-Step Protocol** as the mandatory engineering standard:

1. **Identify the Task** — Read the manifest and task-definition
2. **Locate the Data** — Consult storage-map.yaml to find connection details
3. **Understand the Entity** — Use data-dictionary.md for field meanings and semantics
4. **Validate the Schema** — Ensure payloads match schemas before reading/writing

### Critical Constraints

- **Declarative Access:** Implementation is strictly limited to the storage nodes and entities declared in the manifest. Never access data sources not listed in `storage_dependencies`.
- **USoT Only:** The automation must rely solely on the Unified Source of Truth. No shadow data or local files.
- **Schema Validation:** Before writing to any storage, validate payloads against `schemas/db-tables.sql` and `storage-registry/data-dictionary.md`.
- **No Hardcoded Secrets:** All credentials must come from environment variables via `env-reference-test.md` or `env-reference-production.md`.
- **Runtime Self-Contained:** The automation must run without core-knowledge. Use core-knowledge at build time only. At runtime, use env vars for connections; do not import or read core-knowledge files.

### Automation Runtime and Language

Use the settings in `project-config.yaml`:
- **`automation_runtime`** — Execution environment (`python` or `nodejs`). Determines package manager and file conventions.
- **`automation_language`** — Script syntax (`python`, `javascript`, or `typescript`). When runtime is `nodejs`, use `javascript` or `typescript`; when runtime is `python`, use `python`.

**Defaults:** runtime `python`, language `python`. Override only if the user explicitly requests a different runtime or language for this specific task.

### Implementation Location

All code is implemented in: `Test/{task_id}/` (relative to automations library root)

### Documentation Created During Build

- **Automation Doc** (`automation-doc.md`)
  - Location: `Test/{task_id}/automation-doc.md` (relative to automations library root)
  - Template: `templates/automation-doc-template.md`
  - Documents: Business logic, data lineage, failsafe & error handling, success criteria

### References

- **4-Step Protocol:** See [prompts/agent-workflow.md](../prompts/agent-workflow.md) for detailed protocol steps
- **Environment Variables:** `storage-registry/env-reference-test.md` (for test environment)
- **Schemas:** `schemas/db-tables.sql`, `schemas/allowed-values.md`
- **Storage Registry:** `storage-registry/storage-map.yaml`, `storage-registry/data-dictionary.md`

### Phase 2 Checklist

- [ ] 4-Step Protocol followed for implementation
- [ ] Code uses only declared storage nodes/entities from manifest
- [ ] All data access references storage-map.yaml
- [ ] Schema validation implemented before writes
- [ ] No hardcoded secrets (all via env vars)
- [ ] Automation doc created and complete
- [ ] Code tested in test environment

**Only proceed to Phase 3 when implementation is complete and tested.**

---

## Phase 3: Validation & Testing (The Quality Gate)

**Goal:** Ensure the automation is safe, compliant, and performs as expected before it touches production data.

### The Compliance Checklist

Every automation must pass these checks before deployment:

#### 1. Architectural Alignment

- [ ] **Storage Registry Compliance:** Does the code use `storage-map.yaml` for all data access?
  - Verify: All storage connections reference storage-map.yaml, not hardcoded paths
- [ ] **Schema Compliance:** Does the output match `schemas/db-tables.sql` or schemas in `storage-registry/data-dictionary.md`?
  - Verify: All writes validate against SQL schemas or data-dictionary definitions
  - Check: Vector metadata patterns, cache key patterns match schemas

#### 2. Security Check

- [ ] **Secrets:** Are all keys using environment variables? (No hardcoded keys found)
  - Verify: Search codebase for API keys, passwords, connection strings
  - Check: All credentials sourced from `env-reference-test.md` or `env-reference-production.md`
- [ ] **Scope:** Does the automation have access to ONLY the entities declared in its manifest?
  - Verify: No "ghost data" access (see Declarative Access in `docs/concepts.md`)
  - Check: All storage_dependencies in manifest match actual code usage

#### 3. Storage Registry Protocols

- [ ] **Data Dictionary Compliance:** All field references match `data-dictionary.md` definitions
- [ ] **Entity Mapping:** All entities used exist in `storage-map.yaml`
- [ ] **Access Methods:** Connection methods match those defined in storage-map.yaml

#### 4. Success Verification

- [ ] **Success Criteria:** Automation tested against SUCCESS_METRIC from task-definition
- [ ] **Failure Protocols:** Failure handling tested and documented
- [ ] **Performance:** Execution time and resource usage within acceptable limits

### Validation Checklist Template

Use **[templates/validation-checklist-template.md](../templates/validation-checklist-template.md)** to document your validation results.

### Testing Requirements

1. **Functional Testing:** Automation performs the intended task correctly
2. **Error Handling:** Failure scenarios tested (missing data, invalid inputs, system failures)
3. **Schema Validation:** Data writes validated against schemas
4. **Integration Testing:** All storage connections tested in test environment
5. **Performance Testing:** Execution time and resource usage measured

### Final Sign-off

An automation is only **"Deployment Ready"** once:
- All compliance checklist items are satisfied
- Validation checklist is completed and signed off
- Success criteria are met
- Failure protocols are tested and documented

### Phase 3 Checklist

- [ ] Validation checklist completed (`templates/validation-checklist-template.md`)
- [ ] Storage registry compliance verified
- [ ] Schema compliance verified
- [ ] No hardcoded secrets found
- [ ] Scope limited to declared entities only
- [ ] Success criteria met
- [ ] Failure protocols tested
- [ ] Performance benchmarks acceptable
- [ ] Ready for deployment

**Only after Phase 3 is complete can the automation be deployed to production.**

---

## Post-Validation: Deployment

**Deployment is a manual operation** that occurs after Phase 3 validation passes.

### Deployment Steps

1. **Copy to Production:** Manually copy the entire task folder from `Test/{task_id}/` to `Production/{task_id}/` (paths relative to automations library root)
2. **Update Status:** Set task-definition STATUS to `ACTIVE` in the production copy
3. **Register Task:** Add entry to `task-registry/task-catalog.yaml` (Task Registry) with:
   - task_id, name, version
   - status: ACTIVE (signals task is production-ready)
   - complexity_tier, owner, trigger
   - environment: production
   - storage_dependencies summary
   - business_goal, success_metric
4. **Update Catalog:** Update `last_updated` timestamp in task-catalog.yaml

### Post-Deployment

- Automation is now live in production
- Monitor execution logs
- Use incident-report template if failures occur
- Use agent-handoff template for multi-session work

---

## Summary: The Complete Flow

```
Phase 1: Intake & Documentation
├── Capture requirements
├── Create task-definition.md
├── Create manifest.yaml
└── Map to storage-registry
    ↓
Phase 2: Implementation
├── Follow 4-Step Protocol
├── Implement code
├── Create automation-doc.md
└── Test in test environment
    ↓
Phase 3: Validation & Testing
├── Run validation checklist
├── Verify compliance
├── Test success criteria
└── Sign off
    ↓
Deployment (Manual)
├── Copy to production/
├── Update status to ACTIVE
└── Register in task-catalog.yaml
```

---

## Key Principles

- **No shortcuts:** Each phase must be completed before moving to the next
- **Documentation first:** Phase 1 must be 100% complete before coding begins
- **Validation mandatory:** No automation reaches production without passing Phase 3
- **Declarative Access:** Only use declared storage nodes/entities
- **USoT only:** All data must come from the Unified Source of Truth
