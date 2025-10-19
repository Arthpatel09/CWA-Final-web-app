// API route for `/api/outputs/:id` backed by Prisma
//
// This endpoint supports reading, updating, and deleting a single
// output record. It mirrors the original JSON implementation but
// persists data to a SQLite database via Prisma instead.

export const runtime = 'nodejs';

import { NextResponse } from 'next/server';
// Resolve the Prisma client relative to this file. The client lives in
// `src/lib/db.js`, so we walk up four directories from
// `src/app/api/outputs/[id]/route.js` to reach `src/lib/db.js`.
import { prisma } from '../../../../lib/db';

// GET /api/outputs/:id
// Retrieves a single output record by its ID.
export async function GET(_req, { params }) {
  const item = await prisma.output.findUnique({ where: { id: params.id } });
  if (!item) return new NextResponse('Not found', { status: 404 });
  return NextResponse.json(item);
}

// PUT /api/outputs/:id
// Updates an existing output record. Only provided fields are updated.
export async function PUT(req, { params }) {
  try {
    const update = await req.json();
    const updated = await prisma.output.update({
      where: { id: params.id },
      data: {
        date: update?.date ? new Date(update.date) : undefined,
        tasks: Array.isArray(update.tasks) ? update.tasks : undefined,
        inputs: update.inputs,
        duration: update.duration,
        remaining: update.remaining,
      },
    });
    return NextResponse.json(updated);
  } catch (err) {
    return new NextResponse('Not found', { status: 404 });
  }
}

// DELETE /api/outputs/:id
// Removes an existing output record.
export async function DELETE(_req, { params }) {
  try {
    await prisma.output.delete({ where: { id: params.id } });
    return new NextResponse(null, { status: 204 });
  } catch (err) {
    return new NextResponse('Not found', { status: 404 });
  }
}