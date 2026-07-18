// Daytona sandbox orchestration stub
// This module will handle sandbox lifecycle for procurement runs

/**
 * Creates a Daytona sandbox for a procurement run.
 * @param {object} inputFiles - { requestJson, searchPlanJson, ... }
 * @returns {Promise<{sandboxId: string, status: string}>}
 */
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

// NOTE: This is a scaffold. You must have Daytona CLI installed and accessible from your backend environment.
// You may need to adjust paths and commands for your setup.

export async function createSandbox(inputFiles) {
  // 1. Create a new Daytona sandbox
  // Example: daytona create --name procurement-run-<timestamp>
  const sandboxId = `procurement-run-${Date.now()}`;
  try {
    execSync(`daytona create --name ${sandboxId}`);
    // 2. Copy input files (e.g., request.json) into the sandbox
    const sandboxPath = `/path/to/daytona/sandboxes/${sandboxId}/input`;
    fs.mkdirSync(sandboxPath, { recursive: true });
    for (const [filename, content] of Object.entries(inputFiles)) {
      fs.writeFileSync(path.join(sandboxPath, filename), JSON.stringify(content, null, 2));
    }
    // 3. Copy scripts from your sandbox/ folder into the sandbox
    // (You may want to automate this step or use Daytona's file sync features)
    // Example: execSync(`cp -r ./src/sandbox/* ${sandboxPath}/../`);
    return { sandboxId, status: 'CREATED' };
  } catch (err) {
    throw new Error('Failed to create Daytona sandbox: ' + err.message);
  }
}

export async function executeResearch(sandboxId) {
  // 4. Run your extraction/automation script inside the sandbox
  // Example: daytona exec --name <sandboxId> -- python extract.py
  try {
    execSync(`daytona exec --name ${sandboxId} -- python extract.py`);
    return { status: 'COMPLETED', outputFiles: {} };
  } catch (err) {
    throw new Error('Failed to execute research in Daytona: ' + err.message);
  }
}

export async function retrieveArtifacts(sandboxId) {
  // 5. Retrieve output files from the sandbox
  // Example: read offers.json, evidence.json, screenshots from sandbox output folder
  const outputPath = `/path/to/daytona/sandboxes/${sandboxId}/output`;
  let offers = [], evidence = [], screenshots = [];
  try {
    if (fs.existsSync(path.join(outputPath, 'offers.json')))
      offers = JSON.parse(fs.readFileSync(path.join(outputPath, 'offers.json')));
    if (fs.existsSync(path.join(outputPath, 'evidence.json')))
      evidence = JSON.parse(fs.readFileSync(path.join(outputPath, 'evidence.json')));
    if (fs.existsSync(path.join(outputPath, 'screenshots')))
      screenshots = fs.readdirSync(path.join(outputPath, 'screenshots'));
    return { offers, evidence, screenshots };
  } catch (err) {
    throw new Error('Failed to retrieve artifacts from Daytona: ' + err.message);
  }
}

export async function cleanupSandbox(sandboxId) {
  // 6. Delete the sandbox
  try {
    execSync(`daytona delete --name ${sandboxId}`);
  } catch (err) {
    // Log but don't throw
    console.error('Failed to clean up Daytona sandbox:', err.message);
  }
}

