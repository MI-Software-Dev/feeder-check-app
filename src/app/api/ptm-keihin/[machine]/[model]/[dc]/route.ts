import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  {
    params,
  }: {
    params: Promise<{ machine: string; model: string; dc: string }>;
  }
) {
  const { machine, model, dc } = await params;

  const { searchParams } = new URL(request.url);
  const comment = searchParams.get("comment") ?? "";

  const req = await fetch(
    `${process.env.API_URL}/ptm-keihin/feed-setting/${machine}/${model}/${dc}?sparekey=${encodeURIComponent(
      comment
    )}`,
    {
      method: "GET",
      cache: "no-store",
    }
  );

  if (!req.ok) {
    return NextResponse.json(
      { error: "Upstream API error" },
      { status: req.status }
    );
  }

  const res = await req.json();
  return NextResponse.json(res);
}
