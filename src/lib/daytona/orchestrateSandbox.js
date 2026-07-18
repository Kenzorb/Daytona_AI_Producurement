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

// Use Python SDK via orchestrate.py
export async function createSandbox(inputFiles) {
  // Write input JSON to temp file
  const tempDir = './tmp_daytona';
  fs.mkdirSync(tempDir, { recursive: true });
  const inputPath = path.join(tempDir, 'request.json');
  fs.writeFileSync(inputPath, JSON.stringify(inputFiles.requestJson || inputFiles, null, 2));
  const outputPath = path.join(tempDir, 'output.json');
  const apiKey = process.env.DAYTONA_API_KEY; // Set this in your env

  // Call the Python orchestration script
  try {
    execSync(
      `python ./src/sandbox/orchestrate.py --input ${inputPath} --output ${outputPath} --api_key ${apiKey}`,
      { stdio: 'inherit' }
    );
    const result = JSON.parse(fs.readFileSync(outputPath, 'utf-8'));
    return { sandboxId: result.sandbox_id, status: 'COMPLETED', ...result };
  } catch (err) {
    throw new Error('Failed to run Daytona orchestration: ' + err.message);
  }
}

// The following are not needed with the Python orchestrator, but kept for API compatibility
export async function executeResearch(sandboxId) {
  return { status: 'COMPLETED', outputFiles: {} };
}

export async function retrieveArtifacts(sandboxId) {
  return { offers: [], evidence: [], screenshots: [] };
}

export async function cleanupSandbox(sandboxId) {
  // No-op, handled by Python orchestrator if needed
}


