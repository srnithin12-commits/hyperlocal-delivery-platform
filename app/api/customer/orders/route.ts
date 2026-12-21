import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {requireRole} from "@/lib/auth";
export async function GET(){
 const user=await requireRole(["CUSTOMER"]);if(!user)return NextResponse.json({error:"Customer sign-in required."},{status:401});
 const orders=await prisma.order.findMany({where:{customerId:user.id},include:{restaurant:{select:{name:true}},items:true,events:{orderBy:{createdAt:"asc"}}},orderBy:{createdAt:"desc"},take:50});
 return NextResponse.json({orders:orders.map(o=>({orderNumber:o.orderNumber,status:o.status,restaurant:o.restaurant.name,totalPaise:o.totalPaise,createdAt:o.createdAt,items:o.items.map(i=>({name:i.itemName,quantity:i.quantity,unitPricePaise:i.unitPricePaise})),events:o.events.map(e=>({status:e.status,createdAt:e.createdAt}))}))});
}
