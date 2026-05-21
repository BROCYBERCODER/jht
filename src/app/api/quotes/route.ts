import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const mockQuotes = [
      {
        id: "QT-001",
        companyName: "ABC Manufacturing",
        contactName: "John Doe",
        email: "john@abc.com",
        phone: "+91 98765 43210",
        products: [{ productId: "1", quantity: 10 }],
        status: "pending",
        createdAt: "2026-04-19",
      },
    ];

    return NextResponse.json({
      success: true,
      data: mockQuotes,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch quotes" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const newQuote = {
      id: `QT-${Date.now()}`,
      ...body,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    // In production: save to database
    // Send notification email to admin
    // await sendAdminNotification(newQuote);

    return NextResponse.json({
      success: true,
      data: newQuote,
      message: "Quote request submitted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create quote" },
      { status: 500 }
    );
  }
}
