import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export interface CsvResource {
  url: string;
  title: string;
  description: string;
  primary_category: string;
  secondary_category: string;
  country: string;
  gov_level: string;
  predicted_category: 'scheme' | 'job';
  predicted_subcategory: 'education' | 'health' | 'agriculture' | 'others';
}

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && i + 1 < line.length && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current);
  return result;
}

function readCsvResources(filePath: string): CsvResource[] {
  if (!fs.existsSync(filePath)) return [];

  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n').filter(l => l.trim());

  if (lines.length < 2) return [];

  const headers = parseCsvLine(lines[0]);
  const colMap: Record<string, number> = {};
  headers.forEach((h, i) => { colMap[h.trim()] = i; });

  const resources: CsvResource[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    if (cols.length < headers.length) continue;

    const get = (name: string) => (colMap[name] !== undefined ? cols[colMap[name]] : '');

    const predictedCat = get('predicted_category').trim().toLowerCase();
    const predictedSub = get('predicted_subcategory').trim().toLowerCase();

    if (predictedCat !== 'scheme' && predictedCat !== 'job') continue;
    if (!['education', 'health', 'agriculture', 'others'].includes(predictedSub)) continue;

    resources.push({
      url: get('url').trim(),
      title: get('title').trim(),
      description: get('description').trim(),
      primary_category: get('primary_category').trim(),
      secondary_category: get('secondary_category').trim(),
      country: get('country').trim(),
      gov_level: get('gov_level').trim(),
      predicted_category: predictedCat as 'scheme' | 'job',
      predicted_subcategory: predictedSub as 'education' | 'health' | 'agriculture' | 'others',
    });
  }

  return resources;
}

function readDir(dir: string): string[] {
  try { return fs.readdirSync(dir).filter(f => f.endsWith('.csv')); } catch { return []; }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const subcategory = searchParams.get('subcategory');
    const search = searchParams.get('search')?.toLowerCase();
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '100');

    const baseDir = path.join(process.cwd(), 'rawdataset');
    const jobFiles = readDir(path.join(baseDir, 'jobs'));
    const schemeFiles = readDir(path.join(baseDir, 'schemes'));

    let allResources: (CsvResource & { id: number })[] = [];
    let idCounter = 1;

    for (const file of jobFiles) {
      const filePath = path.join(baseDir, 'jobs', file);
      const resources = readCsvResources(filePath);
      for (const r of resources) {
        if (r.predicted_category === 'job') {
          allResources.push({ ...r, id: idCounter++ });
        }
      }
    }

    for (const file of schemeFiles) {
      const filePath = path.join(baseDir, 'schemes', file);
      const resources = readCsvResources(filePath);
      for (const r of resources) {
        if (r.predicted_category === 'scheme') {
          allResources.push({ ...r, id: idCounter++ });
        }
      }
    }

    if (category) {
      allResources = allResources.filter(r => r.predicted_category === category);
    }
    if (subcategory) {
      allResources = allResources.filter(r => r.predicted_subcategory === subcategory);
    }
    if (search) {
      allResources = allResources.filter(r =>
        r.title.toLowerCase().includes(search) ||
        r.description.toLowerCase().includes(search)
      );
    }

    const total = allResources.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const paginated = allResources.slice(startIndex, startIndex + limit);

    const byCategory: Record<string, number> = {};
    const bySubcategory: Record<string, number> = {};
    allResources.forEach(r => {
      byCategory[r.predicted_category] = (byCategory[r.predicted_category] || 0) + 1;
      bySubcategory[r.predicted_subcategory] = (bySubcategory[r.predicted_subcategory] || 0) + 1;
    });

    return NextResponse.json({
      resources: paginated,
      pagination: { page, limit, total, totalPages },
      stats: { byCategory, bySubcategory, total },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: 'Failed to read resources', details: message }, { status: 500 });
  }
}
