"use client";

export default function CartPage() {
  return (
    <div className="min-h-screen bg-brand-light py-12">
      <div className="container-app">
        <h1 className="section-title">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg p-8 text-center">
              <p className="text-xl text-gray-600">Your cart is empty</p>
              <a href="/shop" className="btn-primary mt-6">
                Continue Shopping
              </a>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md h-fit">
            <h2 className="font-bold text-lg mb-4">Order Summary</h2>
            <div className="space-y-3 border-t pt-4 mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹0</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>₹0</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (GST)</span>
                <span>₹0</span>
              </div>
            </div>
            <div className="border-t pt-4 flex justify-between font-bold text-lg mb-4">
              <span>Total</span>
              <span className="text-brand-primary">₹0</span>
            </div>
            <button className="btn-primary w-full" disabled>
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
