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
const AUTOMATIONS_LIBRARY_PATH = process.env.AUTOMATIONS_LIBRARY_PATH || path.resolve(CORE_KNOWLEDGE_ROOT, '..', process.env.AUTOMATIONS_LIBRARY_DIRNAME || 'uif-automations-library');

/** Path to the task catalog YAML (task-registry) */
const TASK_CATALOG_PATH = path.join(CORE_KNOWLEDGE_ROOT, 'task-registry', 'task-catalog.yaml');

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
  AUTOMATIONS_LIBRARY,
};
