import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { DEMO_USER_ID } from '@/lib/demo-user';
export const dynamic = 'force-dynamic';
export async function GET() {
  try {
    const matches = await prisma.match.findMany({ where: { userId: DEMO_USER_ID }, include: { profile: true }, orderBy: { createdAt: 'desc' } });
    return NextResponse.json(matches.map((m) => ({ id: m.id, createdAt: m.createdAt, profile: { ...m.profile, interests: JSON.parse(m.profile.interests) } })));
  } catch {
    return NextResponse.json({ error: 'Could not load matches.' }, { status: 500 });
  }
}
