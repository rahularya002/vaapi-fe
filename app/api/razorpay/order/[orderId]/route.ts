import { NextRequest, NextResponse } from "next/server";
import { razorpay } from "@/lib/razorpay";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orderId: string }> }
) {
  if (!razorpay) {
    return NextResponse.json(
      { error: "Razorpay is not configured" },
      { status: 500 }
    );
  }

  try {
    const { orderId } = await params;
    const order = await razorpay.orders.fetch(orderId);
    
    return NextResponse.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      status: order.status,
      notes: order.notes,
    });
  } catch (error: any) {
    console.error("Razorpay order fetch error:", error);
    return NextResponse.json(
      { error: error?.message || "Unable to fetch order" },
      { status: 500 }
    );
  }
}

