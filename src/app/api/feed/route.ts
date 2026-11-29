import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { DEMO_USER_ID } from '@/lib/demo-user';

export const dynamic = 'force-dynamic';
export async function GET() {
  try {
    const swiped = await prisma.swipe.findMany({ where: { fromUserId: DEMO_USER_ID }, select: { toProfileId: true } });
    const excluded = swiped.map((s) => s.toProfileId);
    const profiles = await prisma.profile.findMany({ where: { id: { notIn: excluded } }, orderBy: { createdAt: 'asc' } });
    // Deliberately omit IncomingLike data: the API never reveals one-sided likes.
    return NextResponse.json(profiles.map(({ interests, ...p }) => ({ ...p, interests: JSON.parse(interests) })));
  } catch {
    return NextResponse.json({ error: 'Could not load the discovery feed.' }, { status: 500 });
  }
}
