import type {NextRequest} from "next/server";
export function isSameOrigin(req:NextRequest){
 const origin=req.headers.get("origin");if(!origin)return false;
 try{const expected=req.headers.get("x-forwarded-host")||req.headers.get("host");return !!expected&&new URL(origin).host===expected;}catch{return false;}
}
