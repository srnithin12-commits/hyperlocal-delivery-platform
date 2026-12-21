import {NextRequest,NextResponse} from "next/server";
import {z} from "zod";
import {prisma} from "@/lib/prisma";
import {requireRole} from "@/lib/auth";
import {isSameOrigin} from "@/lib/request-security";
async function allowedRestaurantIds(user:{id:string;role:string}){if(user.role==="ADMIN")return (await prisma.restaurant.findMany({select:{id:true}})).map(x=>x.id);return (await prisma.restaurantMember.findMany({where:{userId:user.id},select:{restaurantId:true}})).map(x=>x.restaurantId);}
export async function GET(){
 const user=await requireRole(["RESTAURANT","ADMIN"]);if(!user)return NextResponse.json({error:"Restaurant account required."},{status:401});
 const ids=await allowedRestaurantIds(user);const menuItems=await prisma.menuItem.findMany({where:{restaurantId:{in:ids}},include:{restaurant:{select:{name:true}}},orderBy:[{restaurantId:"asc"},{category:"asc"},{name:"asc"}]});return NextResponse.json({menuItems});
}
const createBody=z.object({restaurantId:z.string().min(1),name:z.string().trim().min(2).max(120),description:z.string().trim().max(500).optional(),category:z.string().trim().min(2).max(80),pricePaise:z.number().int().min(100).max(10000000),isVegetarian:z.boolean().default(false)});
export async function POST(req:NextRequest){
 if(!isSameOrigin(req))return NextResponse.json({error:"Request origin not allowed."},{status:403});
 const user=await requireRole(["RESTAURANT","ADMIN"]);if(!user)return NextResponse.json({error:"Restaurant account required."},{status:401});
 const parsed=createBody.safeParse(await req.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Invalid menu item details."},{status:400});
 const ids=await allowedRestaurantIds(user);if(!ids.includes(parsed.data.restaurantId))return NextResponse.json({error:"You cannot edit this restaurant menu."},{status:403});
 const item=await prisma.menuItem.create({data:{...parsed.data,isAvailable:true}});return NextResponse.json({menuItem:item},{status:201});
}
const updateBody=z.object({id:z.string().min(1),name:z.string().trim().min(2).max(120).optional(),description:z.string().trim().max(500).nullable().optional(),category:z.string().trim().min(2).max(80).optional(),pricePaise:z.number().int().min(100).max(10000000).optional(),isAvailable:z.boolean().optional(),isVegetarian:z.boolean().optional()}).refine(v=>Object.keys(v).some(k=>k!=="id"));
export async function PATCH(req:NextRequest){
 if(!isSameOrigin(req))return NextResponse.json({error:"Request origin not allowed."},{status:403});
 const user=await requireRole(["RESTAURANT","ADMIN"]);if(!user)return NextResponse.json({error:"Restaurant account required."},{status:401});
 const parsed=updateBody.safeParse(await req.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Invalid menu update."},{status:400});
 const ids=await allowedRestaurantIds(user);const item=await prisma.menuItem.findFirst({where:{id:parsed.data.id,restaurantId:{in:ids}}});if(!item)return NextResponse.json({error:"Menu item not found for your restaurant."},{status:404});
 const {id,...data}=parsed.data;const updated=await prisma.menuItem.update({where:{id},data});return NextResponse.json({menuItem:updated});
}
