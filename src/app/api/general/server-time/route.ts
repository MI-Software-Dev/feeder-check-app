import { NextResponse } from "next/server";

export async function GET() {
  const res = await fetch(`${process.env.API_URL}/general/server-time`,{
    method:"GET",
    headers:{
      "Content-Type":"application/json"
    }
  });
  const data = await res.json();
  return NextResponse.json(data);
}
