# [TASK_ID]: [TASK_NAME]

**TEMPLATE:** Copy this template into `uif-automations-library/test/{task_id}/task-definition.md` (for test environment) or `uif-automations-library/production/{task_id}/task-definition.md` (for production) and fill for each new task. Map STORAGE_ID and ENTITY to your project’s `storage-map.yaml` and `data-dictionary.md`.

## 1. METADATA
- **OWNER**: [Name/Department]
- **COMPLEXITY_TIER**: [SIMPLE | MID_COMPLEX | COMPLEX]
- **STATUS**: [DRAFT | APPROVED | IN_DEVELOPMENT | ACTIVE | DEPRECATED]
- **VERSION**: 1.0

---

## 2. PURPOSE_AND_OBJECTIVE
- **BUSINESS_GOAL**: [Describe the high-level 'Why']
- **SUCCESS_METRIC**: [Measurable outcome, e.g., 'Reduce latency by 20%']

---

## 3. DATA_INTEGRATION (SOURCE_OF_TRUTH)
> **Instruction for Agent**: Map these to `storage-map.yaml` and `data-dictionary.md`.

- **PRIMARY_SOURCE**: 
  - **STORAGE_ID**: [e.g., relational_db]
  - **ENTITY**: [e.g., inventory_table]
- **REQUIRED_FIELDS**: [[field_1], [field_2], [field_3]]
- **DATA_INTEGRITY_CHECK**: [Criteria for data validity, e.g., 'Timestamp < 24h']

---

## 4. EXECUTION_LOGIC
- **TRIGGER**: [EVENT | SCHEDULE | MANUAL]
- **LOGIC_STEPS**:
  1. [Action 1: e.g., FETCH data from PRIMARY_SOURCE]
  2. [Action 2: e.g., VALIDATE schema against uif-core-knowledge]
  3. [Action 3: e.g., TRANSFORM data using GPT-4o]
- **HARD_CONSTRAINTS**:
  - [CONSTRAINT_1: e.g., 'Do not modify historical records']
  - [CONSTRAINT_2: e.g., 'Max token usage per run: 5000']

---

## 5. OUTPUT_SPECIFICATION
- **DESTINATION_STORAGE_ID**: [e.g., object_store]
- **DESTINATION_ENTITY**: [e.g., reports_bucket]
- **OUTPUT_FORMAT**: 
  ```json
  {
    "task_id": "string",
    "result": "string",
    "timestamp": "ISO-8601"
  }