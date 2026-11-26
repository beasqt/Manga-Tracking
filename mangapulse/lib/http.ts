import {NextResponse} from 'next/server';
export function error(message:string,status=502){return NextResponse.json({error:message},{status})}
export async function getJson(url:string){const r=await fetch(url,{headers:{Accept:'application/json','User-Agent':'MangaPulse/1.0 (personal manga tracker)'},cache:'no-store',signal:AbortSignal.timeout(12000)});if(!r.ok)throw new Error(`Upstream service returned ${r.status}`);return r.json()}
