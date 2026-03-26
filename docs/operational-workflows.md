# The 5 Operational Workflows

The Unified Intelligence Framework operates through five distinct operational workflows that govern the entire lifecycle of an automation, from initial registration to execution. Each workflow has clear step-by-step procedures.

> **📋 Related Documentation:**
> - **3-Phase Process:** See [3-phase-process.md](./3-phase-process.md) for the detailed development lifecycle (Phase 1, 2, 3)
> - **Intake Mapping:** See [intake-to-artifacts.md](./intake-to-artifacts.md) for detailed Phase 1 guidance
> - **Agent Workflow:** See [prompts/agent-workflow.md](../prompts/agent-workflow.md) for the 4-Step Protocol

---

## 1. Register a Task (The Intake)

**Purpose:** Formally onboard a new automation requirement before any implementation begins.

### Step-by-Step Process

1. **Task Owner submits requirements:**
   - Complete description including objectives, inputs/outputs, and reasoning
   - All 7 intake sections (see [intake-to-artifacts.md](./intake-to-artifacts.md)):
     - Identification (Task Name, Owner, Complexity Tier)
     - Purpose (Objective, Business Goal)
     - Source of Truth (Required data points, USoT location, verification rules)
     - Logic & Trigger (Trigger type, step-by-step logic, hard constraints)
     - Output (Destination, output format)
     - Error Handling (Failure protocol)
     - Benchmarks (Success criteria)

2. **Create formal record:**
   - Document requirements in a structured format
   - Add to **Task Registry** with status **DRAFT** (this can be via `task-registry/task-catalog.yaml` or a tracking system; assign task_id)
   - Once requirements are formally signed off, update status to **APPROVED**

3. **Verify prerequisites:**
   - Ensure all required data sources exist in `storage-registry/storage-map.yaml`
   - Verify entities are documented in `storage-registry/data-dictionary.md`
   - If data sources don't exist, they must be added to storage registry first

### Result

A formally registered task added to the Task Registry with status **DRAFT** (or **APPROVED** after sign-off). The task is documented and ready to proceed to the "Automate" workflow.

### Reference

For detailed mapping of requirements to artifacts, see [intake-to-artifacts.md](./intake-to-artifacts.md).

---

## 2. Automate a Task (The Implementation)

**Purpose:** Transform a registered task into a functional UIF-compliant automation using the 3-Phase Process.

### Step-by-Step Process

Follow the **3-Phase Process** (see [3-phase-process.md](./3-phase-process.md) for complete details):

#### Phase 1: Intake & Documentation
1. Create task folder: `Test/{task_id}/` (relative to automations library root)
2. Create `task-definition.md` using `templates/task-definition-template.md`
3. Create `manifest.yaml` using `templates/task-manifest-template.yaml`
4. Map all data sources to `storage-map.yaml` and `data-dictionary.md`
5. Get user confirmation that documentation is complete

#### Phase 2: Implementation
1. Follow the **4-Step Protocol** (see [prompts/agent-workflow.md](../prompts/agent-workflow.md)):
   - **Step 1:** Identify the Task (Read manifest and task-definition)
   - **Step 2:** Locate the Data (Consult storage-map.yaml)
   - **Step 3:** Understand the Entity (Use data-dictionary.md)
   - **Step 4:** Validate the Schema (Check against schemas before reading/writing)
2. **Check project config:** Read `project-config.yaml` for `automation_runtime` (e.g. python, nodejs) and `automation_language` (e.g. python, javascript, typescript). Use these when implementing unless the user explicitly requests otherwise for this task.
3. Implement automation code in test folder
   - For MID_COMPLEX and COMPLEX tasks, implement all internal simple sub-task modules that belong to the same `task_id` inside this single folder (as separate files/functions). Do **not** create additional `test/{sub_task_id}/` folders or new Task Registry entries for these internal simple sub-task modules unless they are meant to be reused as standalone tasks across multiple workflows.
   - Standard Node runtime layout is required per task folder: use `run.js` as the orchestrator entrypoint and place internal modules/subtasks under `scripts/` (invoked from `run.js`).
   - Environment selection (`test` vs `production`) must **not** be passed as a runtime parameter (e.g., CLI flag). Automations must derive the environment exclusively from the folder structure in the Automation Library: `Test/{task_id}` implies `test`, and `Production/{task_id}` implies `production`. Use this inferred environment for storage connections and logging.
4. Create `automation-doc.md` using `templates/automation-doc-template.md`
5. Test in test environment

#### Phase 3: Validation & Testing
1. Run validation checklist using `templates/validation-checklist-template.md`
2. Verify compliance:
   - Storage registry compliance
   - Schema compliance
   - No hardcoded secrets
   - Scope limited to declared entities
3. Test success criteria and failure protocols
4. Sign off validation checklist

### Critical Constraints

- **Declarative Access:** Only use storage nodes/entities declared in manifest
- **USoT Only:** All data must come from Unified Source of Truth
- **Schema Validation:** Validate all writes against schemas
- **No Hardcoded Secrets:** Use environment variables only
- **Runtime Self-Contained:** Automations must run without core-knowledge. Use core-knowledge at build time; at runtime, use env vars for connections only. No imports or reads of core-knowledge files at runtime.

### Result

The task status is **IN\_DEVELOPMENT** during the build. A completed automation script or agent, validated and ready for deployment.

### Reference

- **Complete 3-Phase Process:** [3-phase-process.md](./3-phase-process.md)
- **4-Step Protocol:** [prompts/agent-workflow.md](../prompts/agent-workflow.md)
- **Validation Checklist:** [templates/validation-checklist-template.md](../templates/validation-checklist-template.md)

---

## 3. Improve an Automation (The Evolution)

**Purpose:** Update an existing automation with new restrictions, refined logic, or changes in data sources to keep it synchronized with evolving business needs.

### Step-by-Step Process

1. **Identify what needs improvement:**
   - Review automation performance and business requirements
   - Identify changes needed:
     - New restrictions or constraints
     - Refined logic or business rules
     - Changes in data sources (new entities, different storage nodes)
     - Updated failure protocols
     - Modified success criteria

2. **Update documentation (Phase 1 artifacts):**
   - Update `task-definition.md` with new requirements
   - Update `manifest.yaml` if storage_dependencies change
   - Update `automation-doc.md` with new logic or constraints
   - If data sources change, update `storage-map.yaml` and `data-dictionary.md` first

3. **Re-implement (Phase 2):**
   - Update code in `Test/{task_id}/`
   - Follow 4-Step Protocol again to ensure changes align with storage registry
   - Test changes in test environment

4. **Re-validate (Phase 3):**
   - Run validation checklist again
   - Verify all changes comply with framework rules
   - Test updated success criteria and failure protocols

5. **Version management:**
   - Update VERSION in `task-definition.md`
   - Document changes in `automation-doc.md` (AUDIT TRAIL section)
   - Update `last_modified` date

### Important Notes

- **If in Production:** Changes must go through test environment first, then redeploy
- **Breaking Changes:** If storage_dependencies change, manifest must be updated
- **Schema Changes:** If schemas change in Brain, all automations using those schemas need updates
- **Backward Compatibility:** Consider impact on existing runs and data

### Result

An improved automation that remains synchronized with business needs and framework requirements.

### Reference

- **3-Phase Process:** [3-phase-process.md](./3-phase-process.md) (re-apply all phases)
- **Declarative Governance:** See [concepts.md](./concepts.md) for how Brain changes flow to automations

---

## 4. Deploy a Task (The Graduation)

**Purpose:** Formally promote a validated automation from test environment to production, making it available for live operational use.

### Prerequisites

- ✅ Phase 3 validation completed and passed
- ✅ Validation checklist signed off
- ✅ All success criteria met
- ✅ Automation tested and working in test environment

### Step-by-Step Process

1. **Copy to Production:**
   - Manually copy entire task folder from:
     - Source: `Test/{task_id}/`
     - Destination: `Production/{task_id}/` (paths relative to automations library root)
   - Ensure all files are copied:
     - `task-definition.md`
     - `manifest.yaml`
     - `automation-doc.md`
     - All code files
     - Any configuration files

2. **Update Status:**
   - Open `Production/{task_id}/task-definition.md` (relative to automations library root)
   - Set STATUS to `ACTIVE`
   - Verify VERSION is correct

3. **Register in Task Catalog:**
   - Open `task-registry/task-catalog.yaml`
   - Add new entry under `registered_tasks:`:
     ```yaml
     {task_id}:
       task_id: {task_id}
       name: "{Task Name}"
       version: "{version}"
       status: ACTIVE
       complexity_tier: {SIMPLE | MID_COMPLEX | COMPLEX}
       owner: "{Owner Name/Department}"
       trigger: {EVENT | SCHEDULE | MANUAL}
       environment: production
       registered_at: "{ISO-8601 timestamp}"
       location: "Production/{task_id}"  # relative to automations library root
       shared_dependencies:
         - name: "{shared_lib_name}"
           folder: "clients/{shared_lib_folder}"  # relative to shared/; folder name may include version, e.g. clients/{shared_lib_folder}-v1
       storage_dependencies:
         - storage_id: {storage_id}
           access: [read, write]
       business_goal: "{Business goal}"
       success_metric: "{Success metric}"
     ```
   - Update `last_updated` timestamp at top of file

4. **Verify Deployment:**
   - Confirm task folder exists in production
   - Verify task-definition STATUS is ACTIVE
   - Confirm entry exists in task-catalog.yaml
   - Test production environment connection (if possible)

### Result

The task's status in the **Task Registry** is updated to **ACTIVE**, signaling it is a stable, production-ready asset available for live operational use.

### Post-Deployment

- Automation is now live in production
- Monitor execution logs (see "Run" workflow below)
- Use `templates/incident-report-template.md` if failures occur
- Use `templates/agent-handoff-template.md` for multi-session work

### Reference

- **Deployment Details:** See [3-phase-process.md](./3-phase-process.md) - Post-Validation: Deployment section
- **Task Catalog:** `task-registry/task-catalog.yaml`

---

## 5. Run an Automated Task (The Execution)

**Purpose:** Execute a deployed automation task and log results, delivering business value with a full audit trail.

### Prerequisites

- ✅ Task is deployed to production (STATUS = ACTIVE)
- ✅ Task is registered in `task-registry/task-catalog.yaml`
- ✅ All environment variables configured (see `storage-registry/env-reference-production.md`)

### Step-by-Step Process

1. **Identify the Task:**
   - Check `task-registry/task-catalog.yaml` to find the task
   - Verify task is ACTIVE and in production environment
   - Read `manifest.yaml` and `task-definition.md` from production folder

2. **Prepare Execution:**
   - Verify environment variables are set (from `env-reference-production.md`)
   - Check storage connections are accessible
   - Review task's trigger type:
     - **EVENT:** Wait for event trigger
     - **SCHEDULE:** Set up scheduler (cron, etc.)
     - **MANUAL:** Execute on demand

3. **Execute the Automation:**
   - Trigger `run.js` according to its trigger type (EVENT, SCHEDULE, or MANUAL)
   - `run.js` orchestrates internal modules/subtasks located under `scripts/`
   - Monitor execution for errors

4. **Log the Run:**
   - Write log entry to automation log file (see `storage-registry/data-dictionary.md` §2)
   - **At start:** Status = `running`
     ```json
     {
       "agent_id": "{agent_identifier}",
       "task_name": "{task_name}",
       "task_id": "{task_id}",
       "status": "running",
       "created_at": "{ISO-8601 timestamp}"
     }
     ```
   - **At completion:** Update status to `success` or `failed`
     ```json
     {
       "agent_id": "{agent_identifier}",
       "task_name": "{task_name}",
       "task_id": "{task_id}",
       "status": "success",  // or "failed"
       "error_message": null,  // or error details if failed
       "created_at": "{ISO-8601 timestamp}",
       "completed_at": "{ISO-8601 timestamp}"
     }
     ```
   - Use only status values from `schemas/allowed-values.md`: `running`, `success`, `failed`

5. **Handle Results:**
   - **If Success:**
     - Verify output matches success criteria from task-definition
     - Document any metrics or KPIs
   - **If Failed:**
     - Create incident report using `templates/incident-report-template.md`
     - Follow failure protocol from automation-doc or manifest
     - Notify stakeholders as defined in failure_protocol

### Logging Requirements

- **Log Location:** File-based (see `storage-registry/data-dictionary.md` §2)
- **Log Format:** JSON with required fields: `agent_id`, `task_name`, `status`, `created_at`
- **Status Values:** Must use `schemas/allowed-values.md` values only
- **Log Every Run:** Both successful and failed runs must be logged

### Result

Real-world task completion with a full audit trail, ensuring high-fidelity execution based on the Unified Source of Truth.

### Reference

- **Automation Logging:** See `storage-registry/data-dictionary.md` §2
- **Allowed Status Values:** `schemas/allowed-values.md`
- **Incident Reporting:** `templates/incident-report-template.md`

---

## Workflow Summary

```
Register → Automate → Deploy → Run
              ↓
          Improve (can happen at any time)
```

### Workflow Relationships

- **Register** → Creates the requirement record
- **Automate** → Uses 3-Phase Process to build the automation
- **Improve** → Can happen anytime, re-applies 3-Phase Process
- **Deploy** → Moves validated automation to production
- **Run** → Executes deployed automation and logs results

### Key Principles

- **Sequential Flow:** Register → Automate → Deploy → Run (in order)
- **Improve Anytime:** Improvement can happen at any stage
- **Validation Required:** Deploy only happens after validation passes
- **Audit Trail:** All runs must be logged
- **USoT Compliance:** All workflows must respect Unified Source of Truth
