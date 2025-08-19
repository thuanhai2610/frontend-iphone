'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { OrderData } from '@/lib/dataCheckout';

// Extended interface for user info
interface ExtendedUserInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  district: string;
  ward: string;
}

export default function CheckoutPage() {
  const [orderData, setOrderData] = useState<OrderData | null>(null);
  const [userInfo, setUserInfo] = useState<ExtendedUserInfo>({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    district: "",
    ward: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';

  // Fetch order data from API
  useEffect(() => {
    const fetchOrderData = async () => {
      try {
        const token = localStorage.getItem('token') || 'your-auth-token';
        
        const response = await fetch(`${API_BASE_URL}/order/checkout`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch order data');
        }

        const data = await response.json();
        setOrderData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    // Load saved user info
    const savedUserInfo = localStorage.getItem("data");
    console.log(savedUserInfo)
    if (savedUserInfo) {
      try {
        const parsed = JSON.parse(savedUserInfo);
        setUserInfo({
          fullName: parsed.fullName || "Nguyen Thuan Hai",
          email: parsed.email || "",
          phone: parsed.phone || "",
          address: parsed.address || "",
          city: parsed.city || "Đà Nẵng",
          district: parsed.district || "Hải Châu",
          ward: parsed.ward || "Hòa Cường Bắc",
        });
      } catch (error) {
        console.error("Error parsing user info:", error);
      }
    }

    fetchOrderData();
  }, []);

  const handleUserInfoChange = (field: keyof ExtendedUserInfo, value: string) => {
    const updatedUserInfo = { ...userInfo, [field]: value };
    setUserInfo(updatedUserInfo);
    localStorage.setItem("userInfo", JSON.stringify(updatedUserInfo));
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'shipped':
      case 'delivered':
      case 'completed':
        return 'bg-gradient-to-r from-green-100 to-green-200 text-green-800 border border-green-300';
      case 'pending':
        return 'bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 border border-yellow-300';
      case 'processing':
        return 'bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 border border-blue-300';
      case 'failed':
      case 'cancelled':
        return 'bg-gradient-to-r from-red-100 to-red-200 text-red-800 border border-red-300';
      default:
        return 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 border border-gray-300';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Đang tải thông tin đơn hàng...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md">
          <div className="text-red-600 text-2xl mb-4 font-semibold">Lỗi: {error}</div>
          <button 
            onClick={() => window.location.reload()}
            className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-6 py-3 rounded-lg hover:from-red-600 hover:to-pink-700 transition-all duration-300 font-medium"
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  if (!orderData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-gray-600 text-xl font-medium">Không có dữ liệu đơn hàng</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Thông Tin Đơn Hàng
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* User Information Form - Rectangular Layout */}
        <div className="mb-8">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center text-white text-sm font-bold mr-3">0</span>
              Thông Tin Khách Hàng
            </h2>
            
            {/* Rectangular grid layout with 4 columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Row 1 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Họ và tên *
                </label>
                <input
                  type="text"
                  value={userInfo.fullName}
                  onChange={(e) => handleUserInfoChange("fullName", e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/80"
                  placeholder="Nhập họ tên"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Số điện thoại *
                </label>
                <input
                  type="tel"
                  value={userInfo.phone}
                  onChange={(e) => handleUserInfoChange("phone", e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/80"
                  placeholder="Nhập số điện thoại"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={userInfo.email}
                  onChange={(e) => handleUserInfoChange("email", e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/80"
                  placeholder="Nhập email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tỉnh/Thành phố
                </label>
                <input
                  type="text"
                  value={userInfo.city}
                  onChange={(e) => handleUserInfoChange("city", e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/80"
                  placeholder="Nhập thành phố/tỉnh"
                />
              </div>

              {/* Row 2 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quận/Huyện
                </label>
                <input
                  type="text"
                  value={userInfo.district}
                  onChange={(e) => handleUserInfoChange("district", e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/80"
                  placeholder="Nhập quận/huyện"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phường/Xã
                </label>
                <input
                  type="text"
                  value={userInfo.ward}
                  onChange={(e) => handleUserInfoChange("ward", e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/80"
                  placeholder="Nhập phường/xã"
                />
              </div>

              <div className="lg:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Địa chỉ chi tiết *
                </label>
                <textarea
                  value={userInfo.address}
                  onChange={(e) => handleUserInfoChange("address", e.target.value)}
                  rows={3}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/80 resize-none"
                  placeholder="Nhập địa chỉ chi tiết"
                />
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Summary - Smaller */}
          <div className="lg:col-span-1">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20 h-fit">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white text-sm font-bold mr-3">1</span>
                Chi Tiết Sản Phẩm
              </h2>
              
              <div className="space-y-4">
                {orderData.items.map((item) => (
                  <div key={item._id} className="bg-gradient-to-r from-white to-blue-50/50 p-4 rounded-xl shadow-lg border border-blue-100/50 hover:shadow-xl transition-all duration-300">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-16 h-16 relative overflow-hidden rounded-lg shadow-md">
                        <Image
                          src={item.variant.images}
                          alt={item.name}
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-grow">
                        <h3 className="text-lg font-bold text-gray-800 mb-2">{item.name}</h3>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Dung lượng:</span>
                            <span className="font-semibold text-gray-800">{item.storage}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Màu sắc:</span>
                            <span className="font-semibold text-gray-800">{item.variant.color}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Số lượng:</span>
                            <span className="font-semibold text-gray-800">{item.variant.quantity}</span>
                          </div>
                          <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
                            <span className="text-gray-500">Thành tiền:</span>
                            <span className="font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                              {formatPrice(item.totalPrice)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Information - Equal width */}
          <div>
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20 h-fit">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="w-8 h-8 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center text-white text-sm font-bold mr-3">2</span>
                Thông Tin Đơn Hàng
              </h2>
              
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg">
                  <span className="text-sm font-medium text-gray-500">Mã đơn hàng</span>
                  <p className="text-gray-800 font-mono text-sm break-all">{orderData._id}</p>
                </div>
                
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                  <span className="text-sm font-medium text-gray-500">Trạng thái</span>
                  <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mt-1 ${getStatusColor(orderData.status)}`}>
                    {orderData.status}
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-green-50 to-teal-50 p-4 rounded-lg">
                  <span className="text-sm font-medium text-gray-500">Phương thức thanh toán</span>
                  <p className="text-gray-800 font-semibold">{orderData.paymentMethod}</p>
                </div>
                
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg">
                  <span className="text-sm font-medium text-gray-500">Địa chỉ giao hàng</span>
                  <p className="text-gray-800 font-semibold">{orderData.shippingAddress}</p>
                </div>
                
                <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg">
                  <span className="text-sm font-medium text-gray-500">Ngày đặt hàng</span>
                  <p className="text-gray-800 font-semibold">{formatDate(orderData.createdAt)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Information - Equal width */}
          <div className="space-y-6">
            {/* Payment Details */}
            {orderData.payments && orderData.payments.length > 0 && (
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20">
                <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white text-sm font-bold mr-3">3</span>
                  Thông Tin Thanh Toán
                </h2>
                
                {orderData.payments.map((payment) => (
                  <div key={payment._id} className="bg-gradient-to-r from-white to-purple-50/30 p-4 rounded-xl border border-purple-100">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-500">Phương thức</span>
                        <span className="font-semibold text-gray-800">{payment.method}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-500">Trạng thái</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(payment.status)}`}>
                          {payment.status}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-500">Số tiền</span>
                        <span className="font-bold text-lg text-purple-600">{formatPrice(payment.amount)}</span>
                      </div>
                      {payment.paidAt && (
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-500">Thời gian thanh toán</span>
                          <span className="text-sm text-gray-700">{formatDate(payment.paidAt)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Total */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-6 text-white">
              <div className="text-center">
                <p className="text-sm font-medium opacity-90 mb-2">Tổng thanh toán</p>
                <p className="text-3xl font-bold">
                  {formatPrice(orderData.totalPriceInOrder)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}