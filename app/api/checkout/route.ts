import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";

export async function POST(request: Request) {
  const user = await currentUser();

  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { variantId } = await request.json();

  const apiKey = process.env.LEMON_SQUEEZY_API_KEY!;
  const storeId = process.env.LEMON_SQUEEZY_STORE_ID!;
 // variantId now comes from the frontend

  const response = await fetch("https://api.lemonsqueezy.com/v1/checkouts", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Accept: "application/vnd.api+json",
      "Content-Type": "application/vnd.api+json",
    },
    body: JSON.stringify({
      data: {
        type: "checkouts",
        attributes: {
         checkout_data: {
  custom: {
    user_id: user.id,
  },
},
        },
        relationships: {
          store: {
            data: {
              type: "stores",
              id: storeId,
            },
          },
          variant: {
            data: {
              type: "variants",
              id: variantId,
            },
          },
        },
      },
    }),
  });

  const json = await response.json();

  return NextResponse.json({
    url: json.data.attributes.url,
  });
}