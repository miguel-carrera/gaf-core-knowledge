# Core-knowledge scripts

Operational scripts for the **governed Brain registry**. Agents must use these instead of editing registry files directly. See **`docs/brain-write-policy.md`**.

All paths are defined in **`config.js`** (notably `AUTOMATIONS_LIBRARY_PATH`).

**Run from the core-knowledge root** (parent of `scripts/`), or ensure you invoke the scripts so that `config.js`’s `__dirname` remains inside `scripts/`.

Install dependencies once: `cd scripts && npm install`

## Configuration

- **`config.js`** — Paths for task catalog, storage map, data dictionary (YAML + MD), project config, schemas, and automations library folders.

Change the automations library location with `AUTOMATIONS_LIBRARY_PATH` or `AUTOMATIONS_LIBRARY_DIRNAME`.

## Scripts

### Task lifecycle

| Script | Governed file |
|--------|----------------|
| `register-task.js <payload.json>` | `task-registry/task-catalog.yaml` |
| `deploy-task.js <task_id>` | Production copy + catalog (uses register-task) |
| `publish-library.js <category> <name> [bump]` | `shared/` in automations library |

**Register:** New task needs `task_id` and required fields; update passes `task_id` + partial fields. See `task-payload.example.json`.

```bash
node scripts/register-task.js scripts/task-payload.example.json
node scripts/deploy-task.js my-task
```

### Storage registry

| Script | Governed file |
|--------|----------------|
| `register-storage-node.js <payload.json>` | `storage-registry/storage-map.yaml` |
| `register-entity.js <payload.json>` | `storage-registry/data-dictionary.yaml` + regenerates `.md` |
| `render-data-dictionary.js` | `storage-registry/data-dictionary.md` only |

**Storage node:** See `storage-node-payload.example.json` — `{ "storage_id", "bump_version"?, "node": { ... } }`

**Entity:** See `entity-payload.example.json` and `docs/brain-write-policy.md` for `kind` values.

**Project config:** See `project-config-payload.example.json`

```bash
node scripts/register-storage-node.js ./my-node.json
node scripts/register-entity.js scripts/entity-payload.example.json
node scripts/render-data-dictionary.js
```

### Project config and schemas

| Script | Governed file |
|--------|----------------|
| `update-project-config.js <payload.json>` | `project-config.yaml` |
| `update-allowed-values.js <payload.json>` | `schemas/allowed-values.md` |
| `update-db-schema.js <payload.json>` | `schemas/db-tables.sql` |

**Allowed values payload:** `{ "intro": "...", "sections": [{ "title", "description?", "values": [{ "value", "meaning" }] }] }`  
Canonical copy: `allowed-values-payload.json` (used to regenerate `schemas/allowed-values.md`). `allowed-values-payload.example.json` mirrors it for documentation.

**DB schema payload:** `{ "statements": ["CREATE TABLE ..."] }` or `{ "sql": "..." }`

```bash
node scripts/update-project-config.js ./runtime.json
node scripts/update-allowed-values.js scripts/allowed-values-payload.json
node scripts/update-db-schema.js ./schema.json
```

## Not governed by scripts

`docs/`, `prompts/`, `templates/`, `README.md`, `storage-registry/env-reference-*.md` — normal PR / human edits.
