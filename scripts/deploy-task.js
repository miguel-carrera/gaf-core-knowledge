#!/usr/bin/env node
/**
 * Deploy a validated task from Test to Production.
 * 1. Copies the task folder from Test/ to Production/
 * 2. Sets STATUS to ACTIVE in task-definition.md
 * 3. Updates the task entry in task-registry/task-catalog.yaml (status ACTIVE, environment production)
 * See docs/operational-workflows.md §4 (Deploy to Production).
 */

const path = require('path');
const fs = require('fs');
const {
  AUTOMATIONS_LIBRARY_PATH,
  AUTOMATIONS_LIBRARY,
} = require('./config.js');
const { registerOrUpdateTask } = require('./register-task.js');

const { TEST_DIR, PRODUCTION_DIR } = AUTOMATIONS_LIBRARY;

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    for (const name of fs.readdirSync(src)) {
      copyRecursive(path.join(src, name), path.join(dest, name));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

function setTaskDefinitionStatus(taskDefPath, status) {
  let content = fs.readFileSync(taskDefPath, 'utf8');
  content = content.replace(/^STATUS:\s*.*$/m, 'STATUS: ' + status);
  content = content.replace(/^(-\s*\*\*STATUS\*\*:\s*).*$/m, '$1' + status);
  fs.writeFileSync(taskDefPath, content);
}

function main() {
  const taskId = process.argv[2];
  if (!taskId) {
    console.error('Usage: node deploy-task.js <task_id>');
    console.error('Example: node deploy-task.js inventory-sync-example');
    console.error('');
    console.error('Source: ' + path.join(AUTOMATIONS_LIBRARY_PATH, TEST_DIR, '<task_id>'));
    console.error('Destination: ' + path.join(AUTOMATIONS_LIBRARY_PATH, PRODUCTION_DIR, '<task_id>'));
    process.exit(1);
  }

  const srcDir = path.join(AUTOMATIONS_LIBRARY_PATH, TEST_DIR, taskId);
  const destDir = path.join(AUTOMATIONS_LIBRARY_PATH, PRODUCTION_DIR, taskId);

  if (!fs.existsSync(AUTOMATIONS_LIBRARY_PATH)) {
    console.error('Automations library not found:', AUTOMATIONS_LIBRARY_PATH);
    process.exit(1);
  }
  if (!fs.existsSync(srcDir)) {
    console.error('Test task folder not found:', srcDir);
    process.exit(1);
  }

  const productionRoot = path.join(AUTOMATIONS_LIBRARY_PATH, PRODUCTION_DIR);
  if (!fs.existsSync(productionRoot)) {
    fs.mkdirSync(productionRoot, { recursive: true });
  }

  console.log('Deploying', taskId, 'from Test to Production...');
  copyRecursive(srcDir, destDir);

  const taskDefPath = path.join(destDir, 'task-definition.md');
  if (fs.existsSync(taskDefPath)) {
    setTaskDefinitionStatus(taskDefPath, 'ACTIVE');
    console.log('Updated task-definition.md STATUS to ACTIVE');
  } else {
    console.warn('No task-definition.md found in destination; remember to set STATUS to ACTIVE.');
  }

  const result = registerOrUpdateTask(
    { task_id: taskId, status: 'ACTIVE', environment: 'production' },
    { addIfNew: false }
  );
  if (result.updated) {
    console.log('Updated task registry: status ACTIVE, environment production');
  } else {
    console.warn('Task not in registry; add it with: node scripts/register-task.js <task-payload.json>');
  }
}

main();
