/**
 * Configuration for uif-core-knowledge scripts.
 * Paths are resolved from this file's location so scripts work regardless of cwd.
 */

const path = require('path');

/** Root of uif-core-knowledge (parent of scripts/) */
const CORE_KNOWLEDGE_ROOT = path.resolve(__dirname, '..');

/**
 * Absolute path to the uif-automations-library (sibling of uif-core-knowledge).
 * Used by register-task, deploy-task, and publish-library scripts.
 */
const AUTOMATIONS_LIBRARY_PATH = path.resolve(CORE_KNOWLEDGE_ROOT, '..', 'uif-automations-library');

/** Path to the task catalog YAML (task-registry) */
const TASK_CATALOG_PATH = path.join(CORE_KNOWLEDGE_ROOT, 'task-registry', 'task-catalog.yaml');

/** Folder names inside uif-automations-library (as used in docs) */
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
