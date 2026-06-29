import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/schemas";
import { appendRecord } from "@/lib/store";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }
  const record = await appendRecord("contact-messages.json", parsed.data);
  return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
}
