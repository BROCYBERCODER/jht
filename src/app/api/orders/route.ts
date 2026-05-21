import { NextRequest, NextResponse } from "next/server";

// Mock data
const mockOrders = [
  {
    id: "ORD-001",
    userId: "user-1",
    items: [{ productId: "1", quantity: 1, price: 28999 }],
    totalAmount: 28999,
    gst: 5220,
    finalAmount: 34219,
    status: "delivered",
    paymentStatus: "paid",
    createdAt: "2026-04-19",
  },
];

export async function GET(request: NextRequest) {
  try {
    // In production: fetch from database
    // const orders = await db.orders.find({ userId: getCurrentUserId() });

    return NextResponse.json({
      success: true,
      data: mockOrders,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const newOrder = {
      id: `ORD-${Date.now()}`,
      userId: "user-1",
      ...body,
      status: "pending",
      paymentStatus: "pending",
      createdAt: new Date().toISOString(),
    };

    // In production: save to database and trigger payment
    // await db.orders.create(newOrder);
    // await triggerPayment(newOrder);

    return NextResponse.json({
      success: true,
      data: newOrder,
      message: "Order created successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create order" },
      { status: 500 }
    );
  }
}
