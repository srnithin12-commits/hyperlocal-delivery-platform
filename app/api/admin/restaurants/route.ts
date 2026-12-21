import {NextRequest,NextResponse} from "next/server";
import {z} from "zod";
import {prisma} from "@/lib/prisma";
import {requireRole} from "@/lib/auth";
import {isSameOrigin} from "@/lib/request-security";
const body=z.object({name:z.string().trim().min(2).max(120),slug:z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(100),description:z.string().trim().max(500).optional(),cuisine:z.string().trim().min(2).max(80),address:z.string().trim().min(8).max(300),phone:z.string().trim().max(20).optional()});
export async function POST(req:NextRequest){
 if(!isSameOrigin(req))return NextResponse.json({error:"Request origin not allowed."},{status:403});
 const admin=await requireRole(["ADMIN"]);if(!admin)return NextResponse.json({error:"Admin access required."},{status:401});
 const parsed=body.safeParse(await req.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Invalid restaurant details."},{status:400});
 try{const restaurant=await prisma.restaurant.create({data:{...parsed.data,area:"Anna Nagar",isApproved:false,isOpen:false}});return NextResponse.json({restaurant:{id:restaurant.id,name:restaurant.name,slug:restaurant.slug,isApproved:restaurant.isApproved,isOpen:restaurant.isOpen}},{status:201});}catch{return NextResponse.json({error:"Could not create restaurant. The slug may already be in use."},{status:409});}
}
