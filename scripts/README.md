# Core-knowledge scripts

Operational scripts for task registration, deployment, and publishing shared libraries. All paths are defined in **`config.js`** (notably `AUTOMATIONS_LIBRARY_PATH`).

**Run from the core-knowledge root** (parent of `scripts/`), or ensure you invoke the scripts so that `config.js`’s `__dirname` remains inside `scripts/`.

## Configuration

- **`config.js`** — Defines:
  - `AUTOMATIONS_LIBRARY_PATH` — absolute path to the automations library (folder containing Production/, Test/, shared/, logs/). Set env var for your project; the folder name is project-specific. Optional: `AUTOMATIONS_LIBRARY_DIRNAME` for sibling folder name.
  - `TASK_CATALOG_PATH` — path to `task-registry/task-catalog.yaml`
  - `AUTOMATIONS_LIBRARY` — folder names: `TEST_DIR`, `PRODUCTION_DIR`, `SHARED_DIR`

Change the automations library location by setting `AUTOMATIONS_LIBRARY_PATH` or adjusting `config.js`.

## Scripts

### 1. Register a task

Adds or updates a task in **task-registry/task-catalog.yaml**. Pass a JSON file with the task data; the script writes the entry and updates `last_updated`. Install dependencies first: `npm install` (in `scripts/`).

- **New task:** Include `task_id` and all required fields: `name`, `version`, `status`, `complexity_tier`, `owner`, `trigger`, `environment`, `shared_dependencies`, `storage_dependencies`, `business_goal`, `success_metric`. Optional: `location`, `registered_at`.
- **Update existing task:** Include `task_id` plus only the fields you want to change (partial data). Any field you omit is left unchanged. Example: `{ "task_id": "inventory-sync", "version": "1.1.0", "status": "ACTIVE" }`.

Copy **scripts/task-payload.example.json** for a new task, fill it in, then run:

```bash
cd scripts && npm install
cd ..
node scripts/register-task.js scripts/task-payload.example.json
```

Or from anywhere with an absolute or relative path to your JSON file:

```bash
node scripts/register-task.js ./my-task.json
```

See **docs/operational-workflows.md** §1 (Register) and §4 (Deploy) for the full process.

### 2. Deploy a task to Production

Copies the task folder from `Test/<task_id>/` to `Production/<task_id>/`, sets `STATUS: ACTIVE` in `task-definition.md`, and updates the task entry in **task-registry/task-catalog.yaml** (status ACTIVE, environment production). If the task is not yet in the catalog, the script reminds you to add it with register-task.js.

**Pre-deploy check:** All shared libraries listed in the task's `manifest.yaml` must be **published** (folder name must end with `_v<n.n.n>`). If any dependency is a development library (no version in the name), deploy is aborted with a message listing them. Publish those libraries first with `publish-library.js`, then update the manifest to reference the versioned folders.

```bash
node scripts/deploy-task.js <task_id>
# Example:
node scripts/deploy-task.js inventory-sync-example
```

### 3. Publish a library to shared

Publishes the **dev** library (folder with no version) to a **versioned** folder `<library_name>_v<n.n.n>`. Full definitions (published vs development, version format, **immutability of published libraries**) are in **docs/shared-libraries.md**.

- **Published** = folder named `<library_name>_v<n.n.n>` (e.g. `log-writer_v1.0.0`). Multiple versions can exist. **Published libraries cannot be changed** (immutable).
- **Development** = folder named only `<library_name>` (no version) at `shared/<category>/<library_name>`. This is the folder that gets published.

The script copies from the dev folder to a new versioned folder. It finds the latest published version (if any), then asks for a **major**, **minor**, or **patch** bump (or you can pass it as the third argument) and writes the new version.

```bash
node scripts/publish-library.js <category> <library_name> [major|minor|patch]
# Example (publish dev library log-writer; prompt for bump if omitted):
node scripts/publish-library.js clients log-writer patch
node scripts/publish-library.js clients google-drive
```

Dev folder must already exist at `shared/<category>/<library_name>` (relative to the automations library root).
