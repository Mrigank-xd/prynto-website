import { NextResponse } from "next/server";
import { z } from "zod";
import { enquirySchema } from "@/lib/enquiry";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const result = enquirySchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { ok: false, message: "Please check the form.", errors: z.flattenError(result.error).fieldErrors },
      { status: 400 },
    );
  }

  // TODO: send this by email or save it to a database. Server logs are temporary.
  console.log("New enquiry", JSON.stringify({ ...result.data, receivedAt: new Date().toISOString() }));

  return NextResponse.json({ ok: true });
}
