"use client";
import React, { useState } from "react";
import Image from "next/image";
import { CreditCard, Check } from "lucide-react";
import { CartData } from "@/lib/dataPayment";
import { useRouter } from "next/navigation";
import toast from 'react-hot-toast';
interface OrderSummaryProps {
  cartData: CartData;
  submitting: boolean;
  onPayment: () => void;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({ cartData }) => {
  const [paymentMethod, setPaymentMethod] = useState<string>("COD");
  const [customAmount, setCustomAmount] = useState<string>("");
  const [paymentSubmitting, setPaymentSubmitting] = useState<boolean>(false);
  const router = useRouter();
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

 const handlePaymentSubmit = async () => {
  const token = localStorage.getItem("token");
  if (!token) {
    toast.error("Vui lòng đăng nhập để tiếp tục!");
    return;
  }

  setPaymentSubmitting(true);
  try {
    const paymentData = {
      method: paymentMethod,
      amount: parseInt(customAmount),
    };

    const response = await fetch(`${API_BASE_URL}/payments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(paymentData),
    });

    const result = await response.json();
    if (result.success === false) {
      toast.error(result.message || "Thanh toán thất bại");
      return;
    }
    if (paymentMethod === "VN PAY" && result.payment.paymentUrl) {
      window.location.href = result.payment.paymentUrl; 
    } else {
      toast.success(result.message || "Thanh toán thành công!");
      setCustomAmount("");
      router.push("/checkout"); 
    }
  } catch (error) {
    console.error("Payment error:", error);
    toast.error("Có lỗi xảy ra khi thanh toán. Vui lòng thử lại!");
  } finally {
    setPaymentSubmitting(false);
  }
};
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "");
    setCustomAmount(raw);
  };

  return (
    <div className="lg:col-span-1">
      <div className="bg-white rounded-xl p-8 shadow-lg sticky top-4 border border-gray-100">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Your Order</h2>
        <div className="space-y-4 max-h-80 overflow-y-auto mb-6">
          {cartData.items.map((item) => (
            <div
              key={item._id}
              className="flex items-center space-x-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl hover:shadow-md transition-all duration-300"
            >
              <Image
                src={
                  item?.variant?.images ||
                  "https://via.placeholder.com/64x64?text=No+Image"
                }
                alt={item?.name || "No name"}
                width={64}
                height={64}
                className="w-16 h-16 object-cover rounded-xl shadow-sm"
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold truncate text-gray-800">
                  {item?.name || "No name"}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Color:{" "}
                  <span className="font-medium">
                    {item?.variant?.color || "No color"}
                  </span>
                </p>
                <p className="text-sm text-gray-600">
                  Storage:{" "}
                  <span className="font-medium">
                    {item?.storage || "No storage"}
                  </span>
                </p>
                <p className="text-sm text-gray-600">
                  Quantity:{" "}
                  <span className="font-medium">
                    {item?.variant?.quantity || 1}
                  </span>
                </p>
              </div>
              <div className="text-base font-bold text-red-600">
                {formatPrice(item?.totalPrice || 0)}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-200 pt-6 space-y-3">
          <div className="flex justify-between text-base text-gray-700">
            <span>Subtotal:</span>
            <span className="font-semibold">
              {formatPrice(cartData.totalPriceInCart)}
            </span>
          </div>
          <div className="flex justify-between text-base text-gray-700">
            <span>Delivery Fee:</span>
            <span className="text-green-600 font-semibold">Free</span>
          </div>
          <div className="flex justify-between text-xl font-bold border-t border-gray-200 pt-3">
            <span className="text-gray-800">Total:</span>
            <span className="text-red-600">
              {formatPrice(cartData.totalPriceInCart)}
            </span>
          </div>
        </div>
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-800">
            <CreditCard className="w-5 h-5 mr-2 text-blue-500" />
            Payment Method
          </h3>

          <div className="space-y-3 mb-6">
            <div
              onClick={() => setPaymentMethod("COD")}
              className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                paymentMethod === "COD"
                  ? "border-blue-500 bg-blue-50 shadow-md"
                  : "border-gray-200 hover:border-gray-300 hover:shadow-sm"
              }`}
            >
              <div className="flex items-center">
                <div
                  className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center transition-all ${
                    paymentMethod === "COD"
                      ? "border-blue-500 bg-blue-500"
                      : "border-gray-300"
                  }`}
                >
                  {paymentMethod === "COD" && (
                    <Check className="w-4 h-4 text-white" />
                  )}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    Cash on Delivery (COD)
                  </h4>
                  <p className="text-sm text-gray-600">
                    Pay when you receive your order
                  </p>
                </div>
              </div>
            </div>
            <div
              onClick={() => setPaymentMethod("VN PAY")}
              className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                paymentMethod === "VN PAY"
                  ? "border-blue-500 bg-blue-50 shadow-md"
                  : "border-gray-200 hover:border-gray-300 hover:shadow-sm"
              }`}
            >
              <div className="flex items-center">
                <div
                  className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center transition-all ${
                    paymentMethod === "VN PAY"
                      ? "border-blue-500 bg-blue-500"
                      : "border-gray-300"
                  }`}
                >
                  {paymentMethod === "VN PAY" && (
                    <Check className="w-4 h-4 text-white" />
                  )}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">VN PAY</h4>
                  <p className="text-sm text-gray-600">
                    Secure online payment via VN PAY
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Payment Amount (VND) *
            </label>
            <input
              type="text"
              value={customAmount}
              onChange={handleAmountChange}
              placeholder="Enter amount..."
              className="w-full p-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg font-semibold"
            />

            <p className="text-xs text-gray-500 mt-2">
              Suggested: {formatPrice(cartData.totalPriceInCart)}
            </p>
          </div>
        </div>
        <button
          onClick={handlePaymentSubmit}
          disabled={paymentSubmitting}
          className="w-full mt-4 bg-gradient-to-r from-red-500 to-red-600 text-white py-4 px-6 rounded-xl text-lg font-bold hover:from-red-600 hover:to-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          {paymentSubmitting
            ? "Processing..."
            : `Pay `}
        </button>
        <div className="mt-6 text-center p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl">
          <p className="text-sm text-gray-700 flex items-center justify-center">
            <span className="text-lg mr-2">🔒</span>
            Your information is secure and encrypted
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
