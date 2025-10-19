export const runtime = 'nodejs';

import { NextResponse } from 'next/server';
import { prisma } from '@/src/lib/db';

export async function GET(_req, { params }) {
  const item = await prisma.output.findUnique({ where: { id: params.id } });
  if (!item) return new NextResponse('Not found', { status: 404 });
  return NextResponse.json(item);
}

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

export async function DELETE(_req, { params }) {
  try {
    await prisma.output.delete({ where: { id: params.id } });
    return new NextResponse(null, { status: 204 });
  } catch (err) {
    return new NextResponse('Not found', { status: 404 });
  }
}
