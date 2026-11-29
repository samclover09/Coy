import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { DEMO_USER_ID } from '@/lib/demo-user';
export async function POST(request:NextRequest) {
 try {
  const body=await request.json(); const profileId=typeof body.profileId==='string'?body.profileId:''; const action=body.action;
  if(!profileId||!['like','pass'].includes(action)) return NextResponse.json({error:'profileId and action (like or pass) are required.'},{status:400});
  const profile=await prisma.profile.findUnique({where:{id:profileId}});
  if(!profile) return NextResponse.json({error:'Profile not found.'},{status:404});
  const result=await prisma.$transaction(async tx=>{
   const existing=await tx.swipe.findUnique({where:{fromUserId_toProfileId:{fromUserId:DEMO_USER_ID,toProfileId:profileId}}});
   if(existing) return {duplicate:true,matched:false};
   await tx.swipe.create({data:{fromUserId:DEMO_USER_ID,toProfileId:profileId,action}});
   if(action!=='like') return {duplicate:false,matched:false};
   const incoming=await tx.incomingLike.findUnique({where:{profileId}});
   if(!incoming) return {duplicate:false,matched:false};
   const match=await tx.match.upsert({where:{userId_profileId:{userId:DEMO_USER_ID,profileId}},create:{userId:DEMO_USER_ID,profileId},update:{},include:{profile:true}});
   return {duplicate:false,matched:true,match};
  });
  if(result.duplicate) return NextResponse.json({error:'This profile has already been swiped on.'},{status:409});
  if(result.matched&&result.match) return NextResponse.json({success:true,matched:true,match:{id:result.match.id,profile:{...result.match.profile,interests:JSON.parse(result.match.profile.interests)}}});
  return NextResponse.json({success:true,matched:false});
 } catch { return NextResponse.json({error:'Unable to save this swipe. Please try again.'},{status:500}); }
}
