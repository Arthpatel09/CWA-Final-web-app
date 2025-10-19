// API route for `/api/outputs` backed by Prisma
//
// This endpoint supports listing all outputs (GET) and creating a new
// output (POST). The logic here mirrors the original file‑based implementation
// but persists data to a SQLite database via Prisma instead of writing
// to JSON files. To avoid duplicate connections during development,
// the Prisma client is imported from a singleton defined in `src/lib/db`.

export const runtime = 'nodejs';

import { NextResponse } from 'next/server';
// Resolve the Prisma client relative to this file. The client lives in
// `src/lib/db.js`, so we walk up three directories from
// `src/app/api/outputs/route.js` to reach `src/lib/db.js`.
import { prisma } from '../../../lib/db';

// GET /api/outputs
// Returns all outputs ordered by date descending.
export async function GET() {
  const items = await prisma.output.findMany({ orderBy: { date: 'desc' } });
  return NextResponse.json(items);
}

// POST /api/outputs
// Creates a new output record. The expected body may include
// `date` (string), `tasks` (array), `inputs` (object), `duration`
// (number) and `remaining` (number). Missing fields will fall back
// to Prisma defaults (e.g. date defaults to now()).
export async function POST(req) {
  try {
    const body = await req.json();
    const created = await prisma.output.create({
      data: {
        date: body?.date ? new Date(body.date) : undefined,
        tasks: Array.isArray(body.tasks) ? body.tasks : [],
        inputs: body.inputs ?? {},
        duration: body.duration ?? null,
        remaining: body.remaining ?? null,
      },
    });
    return NextResponse.json({ id: created.id }, { status: 201 });
  } catch (err) {
    console.error('POST /api/outputs error', err);
    return new NextResponse('Failed to save', { status: 500 });
  }
}