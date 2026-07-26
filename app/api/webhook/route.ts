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

    console.log(JSON.stringify(payload, null, 2));

    console.log("LEMON EVENT:", payload.meta.event_name);

   if (payload.meta.event_name === "order_created") {

  const userId = payload.meta.custom_data?.user_id;

  const variantId =
    payload.data.attributes.first_order_item.variant_id;

  if (!userId) {
    return NextResponse.json(
      { error: "Missing user id" },
      { status: 400 }
    );
  }

  let creditsToAdd = 0;

  if (variantId === 1933281) {
    creditsToAdd = 1;
  } else if (variantId === 1936469) {
    creditsToAdd = 3;
  } else if (variantId === 1936472) {
    creditsToAdd = 10;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("credits")
    .eq("user_id", userId)
    .single();

  await supabase
    .from("profiles")
    .update({
      credits: (profile?.credits ?? 0) + creditsToAdd,
    })
    .eq("user_id", userId);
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