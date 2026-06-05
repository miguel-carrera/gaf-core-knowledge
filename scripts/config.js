/**
 * Configuration for core-knowledge scripts.
 * Paths are resolved from this file's location so scripts work regardless of cwd.
 */

const path = require('path');

/** Root of the core-knowledge repository (parent of scripts/) — resolved by traversal, no folder name */
const CORE_KNOWLEDGE_ROOT = path.resolve(__dirname, '..');

/**
 * Absolute path to the automations library (folder containing Production/, Test/, shared/, logs/).
 * Set AUTOMATIONS_LIBRARY_PATH for your project; the folder name is project-specific.
 * Optional: set AUTOMATIONS_LIBRARY_DIRNAME for sibling folder name (default used only for template layout).
 */
const AUTOMATIONS_LIBRARY_PATH = process.env.AUTOMATIONS_LIBRARY_PATH || path.resolve(CORE_KNOWLEDGE_ROOT, '..', process.env.AUTOMATIONS_LIBRARY_DIRNAME || 'gaf-automations-library');

/** Path to the task catalog YAML (task-registry) */
const TASK_CATALOG_PATH = path.join(CORE_KNOWLEDGE_ROOT, 'task-registry', 'task-catalog.yaml');

const STORAGE_REGISTRY_DIR = path.join(CORE_KNOWLEDGE_ROOT, 'storage-registry');
const SCHEMAS_DIR = path.join(CORE_KNOWLEDGE_ROOT, 'schemas');

/** Governed operational registry paths (see docs/brain-write-policy.md) */
const STORAGE_MAP_PATH = path.join(STORAGE_REGISTRY_DIR, 'storage-map.yaml');
const DATA_DICTIONARY_YAML_PATH = path.join(STORAGE_REGISTRY_DIR, 'data-dictionary.yaml');
const DATA_DICTIONARY_MD_PATH = path.join(STORAGE_REGISTRY_DIR, 'data-dictionary.md');
const PROJECT_CONFIG_PATH = path.join(CORE_KNOWLEDGE_ROOT, 'project-config.yaml');
const ALLOWED_VALUES_PATH = path.join(SCHEMAS_DIR, 'allowed-values.md');
const DB_TABLES_SQL_PATH = path.join(SCHEMAS_DIR, 'db-tables.sql');

/** Folder names inside the automations library root (as used in docs and scripts) */
const AUTOMATIONS_LIBRARY = {
  TEST_DIR: 'Test',
  PRODUCTION_DIR: 'Production',
  SHARED_DIR: 'shared',
};

module.exports = {
  CORE_KNOWLEDGE_ROOT,
  AUTOMATIONS_LIBRARY_PATH,
  TASK_CATALOG_PATH,
  STORAGE_MAP_PATH,
  DATA_DICTIONARY_YAML_PATH,
  DATA_DICTIONARY_MD_PATH,
  PROJECT_CONFIG_PATH,
  ALLOWED_VALUES_PATH,
  DB_TABLES_SQL_PATH,
  AUTOMATIONS_LIBRARY,
};
