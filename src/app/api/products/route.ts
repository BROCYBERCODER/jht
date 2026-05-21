import { NextRequest, NextResponse } from "next/server";

// Mock data - will be replaced with actual database
const mockProducts = [
  {
    id: "1",
    name: "General 1.5 Ton Split AC",
    price: 28999,
    originalPrice: 32999,
    category: "AC Units",
    inStock: true,
    quantity: 15,
    rating: 4.5,
    reviews: 128,
  },
  {
    id: "2",
    name: "AC Compressor Assembly",
    price: 8499,
    originalPrice: 10999,
    category: "Spare Parts",
    inStock: true,
    quantity: 3,
    rating: 4.2,
    reviews: 65,
  },
  {
    id: "3",
    name: "Premium Air Filter Pack",
    price: 1299,
    originalPrice: 1799,
    category: "Spare Parts",
    inStock: true,
    quantity: 50,
    rating: 4.7,
    reviews: 234,
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");

    let filteredProducts = mockProducts;

    if (category) {
      filteredProducts = filteredProducts.filter((p) =>
        p.category.toLowerCase().includes(category.toLowerCase())
      );
    }

    return NextResponse.json({
      success: true,
      data: filteredProducts,
      total: filteredProducts.length,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // This would normally save to database
    const body = await request.json();

    const newProduct = {
      id: String(mockProducts.length + 1),
      ...body,
    };

    return NextResponse.json({
      success: true,
      data: newProduct,
      message: "Product created successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create product" },
      { status: 500 }
    );
  }
}
