import { NextResponse } from 'next/server';
import { execSync } from 'child_process';
import path from 'path';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const text: string = body.text || body.query || '';

    if (!text || text.trim().length === 0) {
      return NextResponse.json({ error: 'No text provided' }, { status: 400 });
    }

    const predictPath = path.join(process.cwd(), 'rawdataset', 'predict.py');
    const stdout = execSync(`python "${predictPath}" "${text.replace(/"/g, '\\"')}"`, {
      timeout: 60000,
      cwd: process.cwd(),
      encoding: 'utf-8',
    });

    const result = JSON.parse(stdout.trim());

    if (result.error) {
      return NextResponse.json(result, { status: 500 });
    }

    return NextResponse.json({
      category: result.category,
      subcategory: result.subcategory,
      model: 'Python LogisticRegression (scikit-learn)',
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: 'Classification failed', details: message }, { status: 500 });
  }
}
