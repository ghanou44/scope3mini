import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();

    const signature = req.headers.get("X-Signature");

    const secret = process.env.LEMON_SQUEEZY_WEBHOOK_SECRET;

    if (!signature || !secret) {
      return NextResponse.json(
        { error: "Missing signature or secret" },
        { status: 400 }
      );
    }

    const hash = crypto
      .createHmac("sha256", secret)
      .update(rawBody)
      .digest("hex");

    if (hash !== signature) {
      return NextResponse.json(
        { error: "Invalid signature" },
        { status: 401 }
      );
    }

    const payload = JSON.parse(rawBody);

    console.log("LEMON EVENT:", payload.meta.event_name);

    if (payload.meta.event_name === "order_created") {
      const reportId =
        payload.meta.custom_data?.report_id;

      if (reportId) {
        await supabase
          .from("reports")
          .update({
            payment_status: "paid",
          })
          .eq("id", reportId);
      }
    }

    return NextResponse.json({ received: true });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Webhook failed" },
      { status: 500 }
    );
  }
}