import {NextRequest,NextResponse} from "next/server";
import {z} from "zod";
import {prisma} from "@/lib/prisma";
import {requireRole} from "@/lib/auth";
import {isSameOrigin} from "@/lib/request-security";
export const dynamic="force-dynamic";
const body=z.object({orderId:z.string().min(1),latitude:z.number().min(-90).max(90),longitude:z.number().min(-180).max(180)});
export async function POST(req:NextRequest){
 if(!isSameOrigin(req))return NextResponse.json({error:"Request origin not allowed."},{status:403});
 const user=await requireRole(["DELIVERY","ADMIN"]);if(!user)return NextResponse.json({error:"Delivery partner account required."},{status:401});
 const parsed=body.safeParse(await req.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Valid GPS coordinates are required."},{status:400});
 const assignment=await prisma.deliveryAssignment.findFirst({where:{orderId:parsed.data.orderId,...(user.role==="ADMIN"?{}:{assignedUserId:user.id})},select:{id:true,order:{select:{status:true}}}});
 if(!assignment)return NextResponse.json({error:"Delivery assignment not found."},{status:404});
 if(!["PICKED_UP","READY_FOR_PICKUP"].includes(assignment.order.status))return NextResponse.json({error:"Location sharing is only available during an active delivery."},{status:409});
 await prisma.deliveryAssignment.update({where:{id:assignment.id},data:{latitude:parsed.data.latitude,longitude:parsed.data.longitude,locationUpdatedAt:new Date()}});
 return NextResponse.json({ok:true,updatedAt:new Date().toISOString()});
}
