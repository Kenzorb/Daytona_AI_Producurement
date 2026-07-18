// Next.js API route for starting a procurement run with Daytona (stub)
import { NextResponse } from 'next/server';
import { createSandbox, executeResearch, retrieveArtifacts, cleanupSandbox } from '../../../lib/daytona/orchestrateSandbox';

export async function POST(req) {
  try {
    const body = await req.json();
    // 1. Create sandbox
    const sandbox = await createSandbox({ requestJson: body });
    // 2. Execute research (stub)
    const research = await executeResearch(sandbox.sandboxId);
    // 3. Retrieve artifacts (stub)
    const artifacts = await retrieveArtifacts(sandbox.sandboxId);
    // 4. Cleanup (stub)
    await cleanupSandbox(sandbox.sandboxId);
    // 5. Return results
    return NextResponse.json({
      status: 'COMPLETED',
      sandboxId: sandbox.sandboxId,
      offers: artifacts.offers,
      evidence: artifacts.evidence,
      screenshots: artifacts.screenshots,
    });
  } catch (err) {
    return NextResponse.json({ status: 'FAILED', error: err.message }, { status: 500 });
  }
}
