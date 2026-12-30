import { NextResponse } from "next/server";
import { getPackages } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const packages = await getPackages();
  return NextResponse.json({ packages });
}
