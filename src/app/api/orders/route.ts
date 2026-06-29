import { NextResponse } from "next/server";
import { orderSchema } from "@/lib/schemas";
import { appendRecord } from "@/lib/store";
import { getProductBySlug } from "@/data/products";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = orderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  const lineItems = [];
  for (const item of parsed.data.items) {
    const product = getProductBySlug(item.slug);
    if (!product) {
      return NextResponse.json({ error: "unknown_product", slug: item.slug }, { status: 400 });
    }
    lineItems.push({
      slug: product.slug,
      name: product.name.vi,
      unitPrice: product.price,
      quantity: item.quantity,
      lineTotal: product.price * item.quantity,
    });
  }
  const total = lineItems.reduce((sum, l) => sum + l.lineTotal, 0);

  const record = await appendRecord("orders.json", {
    ...parsed.data,
    items: lineItems,
    total,
    status: "pending_payment",
  });

  return NextResponse.json({ ok: true, orderId: record.id, total }, { status: 201 });
}
