"use client";
import React, { useState, useEffect } from "react";
import {
  Truck,
  MapPin,
  Phone,
  User,
  Mail,
  ShoppingCart,
} from "lucide-react";
import Header from "@/components/Header";
import { CartData, UserInfo } from "@/lib/dataPayment";
import OrderSummary from "@/components/OrderSummery";

const PaymentsPage: React.FC = () => {
  const [cartData, setCartData] = useState<CartData | null>(null);
  const [userInfo, setUserInfo] = useState<UserInfo>({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    district: "",
    ward: "",
  });
  const [paymentMethod] = useState<string>("COD");
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';

  useEffect(() => {
    const fetchCartData = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Vui lòng đăng nhập để tiếp tục");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_BASE_URL}/cart`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Không thể lấy thông tin giỏ hàng");
        }

        const data = await response.json();
        setCartData(data);
      } catch (error) {
        console.error("Error fetching cart:", error);
        setError("Có lỗi xảy ra khi tải giỏ hàng");
      } finally {
        setLoading(false);
      }
    };

    const savedUserInfo = localStorage.getItem("data");
    if (savedUserInfo) {
      try {
        setUserInfo(JSON.parse(savedUserInfo));
      } catch (error) {
        console.error("Error parsing user info:", error);
      }
    }

    fetchCartData();
  }, []);

  const handleUserInfoChange = (field: keyof UserInfo, value: string) => {
    const updatedUserInfo = { ...userInfo, [field]: value };
    setUserInfo(updatedUserInfo);
    localStorage.setItem("userInfo", JSON.stringify(updatedUserInfo));
  };

  const handlePayment = async () => {
    if (!cartData || cartData.items.length === 0) {
      alert("Giỏ hàng trống!");
      return;
    }

    // Validate thông tin user
    if (!userInfo.fullName || !userInfo.phone || !userInfo.address) {
      alert("Vui lòng điền đầy đủ thông tin giao hàng!");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Vui lòng đăng nhập để tiếp tục!");
      return;
    }

    setSubmitting(true);
    try {
      const paymentData = {
        paymentMethod: paymentMethod,
        shippingAddress: {
          name: userInfo.fullName,
          phone: userInfo.phone,
          email: userInfo.email,
          address: userInfo.address,
          city: userInfo.city,
          district: userInfo.district,
          ward: userInfo.ward,
        },
        items: cartData.items.map((item) => ({
          productId: item.product,
          variantId: item.variant._id,
          quantity: item.variant.quantity,
          price: item.variant.price,
        })),
        totalAmount: cartData.totalPriceInCart,
      };

      const response = await fetch(`${API_BASE_URL}/payments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(paymentData),
      });

      if (!response.ok) {
        throw new Error("Có lỗi xảy ra khi xử lý thanh toán");
      }

      const result = await response.json();

      if (paymentMethod === "VNPAY" && result.paymentUrl) {
        // Redirect đến VN PAY
        window.location.href = result.paymentUrl;
      } else {
        // COD - hiển thị thông báo thành công
        alert("Đặt hàng thành công! Cảm ơn bạn đã mua hàng.");
        // Có thể redirect về trang đơn hàng
        window.location.href = "/orders";
      }
    } catch (error) {
      console.error("Payment error:", error);
      alert("Có lỗi xảy ra khi thanh toán. Vui lòng thử lại!");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-red-500 text-lg mb-4">{error}</p>
          <button
            onClick={() => (window.location.href = "/cart")}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
          >
            Quay lại giỏ hàng
          </button>
        </div>
      </div>
    );
  }

  if (!cartData || cartData.items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg mb-4">Giỏ hàng trống</p>
          <button
            onClick={() => (window.location.href = "/products")}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
          >
            Tiếp tục mua sắm
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-800">Thanh Toán</h1>
          <p className="text-gray-600">Hoàn tất đơn hàng của bạn</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Thông tin giao hàng và thanh toán */}
          <div className="lg:col-span-2 space-y-6">
            {/* Thông tin giao hàng */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Truck className="w-5 h-5 mr-2 text-blue-500" />
                Thông tin giao hàng
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <User className="w-4 h-4 inline mr-1" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={userInfo.fullName}
                    onChange={(e) =>
                      handleUserInfoChange("fullName", e.target.value)
                    }
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Nhập họ tên"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Phone className="w-4 h-4 inline mr-1" />
                    Phone *
                  </label>
                  <input
                    type="tel"
                    value={userInfo.phone}
                    onChange={(e) =>
                      handleUserInfoChange("phone", e.target.value)
                    }
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Nhập số điện thoại"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Mail className="w-4 h-4 inline mr-1" />
                    Email
                  </label>
                  <input
                    type="email"
                    value={userInfo.email}
                    onChange={(e) =>
                      handleUserInfoChange("email", e.target.value)
                    }
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Nhập email"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    value={userInfo.city}
                    onChange={(e) =>
                      handleUserInfoChange("city", e.target.value)
                    }
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Nhập thành phố/tỉnh"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                   District
                  </label>
                  <input
                    type="text"
                    value={userInfo.district}
                    onChange={(e) =>
                      handleUserInfoChange("district", e.target.value)
                    }
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Nhập quận/huyện"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ward/Commune

                  </label>
                  <input
                    type="text"
                    value={userInfo.ward}
                    onChange={(e) =>
                      handleUserInfoChange("ward", e.target.value)
                    }
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Nhập phường/xã"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="w-4 h-4 inline mr-1" />
                   Detailed address *
                  </label>
                  <textarea
                    value={userInfo.address}
                    onChange={(e) =>
                      handleUserInfoChange("address", e.target.value)
                    }
                    rows={3}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Nhập địa chỉ chi tiết"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary Component */}
          <OrderSummary
            cartData={cartData}
            submitting={submitting}
            onPayment={handlePayment}
          />
        </div>
      </div>
    </div>
  );
};

export default PaymentsPage;