import {NextRequest,NextResponse} from "next/server";
import {destroySession} from "@/lib/auth";
import {isSameOrigin} from "@/lib/request-security";
export async function POST(req:NextRequest){if(!isSameOrigin(req))return NextResponse.json({error:"Request origin not allowed."},{status:403});await destroySession();return NextResponse.json({ok:true});}
