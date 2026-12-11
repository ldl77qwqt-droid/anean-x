import { NextRequest, NextResponse } from "next/server";
import { api, normalize, Sport, TZ } from "@/lib/provider";
import { rangeQuery } from "@/lib/time";
export async function GET(req:NextRequest){
  const p=req.nextUrl.searchParams, sport=(p.get("sport")==="basketball"?"basketball":"football") as Sport, range=p.get("range")??"live";
  const rq=rangeQuery(range);
  try{
    const path=sport==="football"?`/fixtures?${rq}&timezone=${TZ}`:`/games?${rq}&timezone=${TZ}`;
    const rows=await api(sport,path,range==="live"?15:300);
    return NextResponse.json({matches:rows.map(x=>normalize(sport,x)),fetchedAt:new Date().toISOString(),delayedSeconds:range==="live"?15:300});
  }catch(e:any){ return NextResponse.json({error:e.message},{status:502}); }
}
