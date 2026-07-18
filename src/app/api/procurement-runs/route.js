// Next.js API route for starting a procurement run with Daytona (stub)
import { NextResponse } from 'next/server';
import { createSandbox } from '../../../lib/daytona/orchestrateSandbox';

export async function POST(req) {
  try {
    const body = await req.json();
    // Run the full orchestration (create, run, retrieve, cleanup)
    const result = await createSandbox({ requestJson: body });
    // Return the result from the Python orchestrator
    return NextResponse.json({
      status: 'COMPLETED',
      ...result,
    });
  } catch (err) {
    return NextResponse.json({ status: 'FAILED', error: err.message }, { status: 500 });
  }
}

