import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
export async function POST(request){try{const data=await request.json();const lead={...data,createdAt:new Date().toISOString(),channel:data.source||'website',status:'new'};const fp=path.join('/tmp','koken-leads.json');let leads=[];try{leads=JSON.parse(await fs.readFile(fp,'utf8'))}catch{}leads.push(lead);await fs.writeFile(fp,JSON.stringify(leads,null,2));return NextResponse.json({ok:true,leadId:leads.length})}catch(e){return NextResponse.json({ok:false,error:'Invalid request'},{status:400})}}
