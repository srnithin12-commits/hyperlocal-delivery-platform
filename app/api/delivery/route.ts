import {NextResponse} from "next/server";
// Intentionally locked until verified delivery-partner identity and assignment ownership are implemented.
export async function GET(){return NextResponse.json({error:"Delivery partner authentication is not enabled."},{status:401});}
export async function PATCH(){return NextResponse.json({error:"Delivery partner authentication is not enabled."},{status:401});}
