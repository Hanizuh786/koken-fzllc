import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
export async function GET(){const fp=path.join('/tmp','koken-leads.json');try{return NextResponse.json(JSON.parse(await fs.readFile(fp,'utf8')))}catch{return NextResponse.json([])}}
