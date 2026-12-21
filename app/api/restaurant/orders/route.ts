import {NextResponse} from "next/server";
// Intentionally locked until authentication and restaurant-scoped authorisation are implemented.
export async function GET(){return NextResponse.json({error:"Merchant authentication is not enabled. No order data can be accessed."},{status:401});}
export async function PATCH(){return NextResponse.json({error:"Merchant authentication is not enabled. No order can be changed."},{status:401});}
