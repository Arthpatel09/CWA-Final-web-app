export const runtime = 'nodejs';

import { NextResponse } from 'next/server';
import { prisma } from '@/src/lib/db';

export async function GET() {
  const items = await prisma.output.findMany({ orderBy: { date: 'desc' } });
  return NextResponse.json(items);
}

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
