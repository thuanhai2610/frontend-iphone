"use client";

import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Package,
  ShoppingCart,
  Users,
  TrendingUp,
  Eye,
  Edit,
  DollarSign,
  Star,
  Zap,
} from "lucide-react";
import { ChartData, DashboardData } from "@/lib/dataAdminPage";
export default function AdminDashboard() {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001";

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token =
          localStorage.getItem("token") || sessionStorage.getItem("token");

        if (!token) {
          throw new Error(
            "Không tìm thấy token xác thực. Vui lòng đăng nhập lại."
          );
        }

        const response = await fetch(`${API_BASE_URL}/admin/dashboard`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();
        if (!response.ok || data.statusCode === 403) {
          throw new Error(
            data.message || "Token không hợp lệ hoặc đã hết hạn."
          );
        } else {
         setDashboardData(data);

        } 

      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");

        if (err instanceof Error && err.message.includes("Token")) {
          window.location.href = "/login";
          console.error("Authentication error:", err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  const formatChartDate = (dateObj: {
    year: number;
    month: number;
    day: number;
  }) => {
    return `${dateObj.day}/${dateObj.month}/${dateObj.year}`;
  };
  const chartData: ChartData[] =
    dashboardData?.revenue.result[0]?.revenue.map((item) => ({
      date: formatChartDate(item._id),
      revenue: item.totalRevenue,
      orders: item.totalOrders,
    })) || [];
  const productData =
    dashboardData?.revenue.result[0]?.product.map((item) => ({
      name: `${item.name} ${item.storage}`,
      value: item.totalProductSold,
    })) || [];

  const COLORS = [
    "#8b5cf6",
    "#06b6d4",
    "#10b981",
    "#f59e0b",
    "#ef4444",
    "#ec4899",
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
          <p className="text-gray-400 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-8 max-w-md">
          <h3 className="text-red-400 text-lg font-semibold mb-2">
            Fail to load value
          </h3>
          <p className="text-gray-300">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className=" p-6 space-y-8">
      <div className="relative">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent mb-3">
          Admin Dashboard
        </h1>
        <div className="absolute -top-2 -left-2 w-16 h-16 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 rounded-full blur-xl"></div>
        <p className="text-gray-400 text-base">Overview of your iPhone store</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="group relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
          <div className="relative bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-purple-500/50 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-2">Total product</p>
                <p className="text-2xl font-bold text-white">
                  {dashboardData?.totalProduct}
                </p>
              </div>
              <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-3 rounded-full">
                <Package className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="group relative">
          <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-teal-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
          <div className="relative bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-green-500/50 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-2">Total orders</p>
                <p className="text-2xl font-bold text-white">
                  {dashboardData?.totalOrder}
                </p>
              </div>
              <div className="bg-gradient-to-r from-green-500 to-teal-500 p-3 rounded-full">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="group relative">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
          <div className="relative bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-pink-500/50 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-2">Customer</p>
                <p className="text-2xl font-bold text-white">
                  {dashboardData?.totalUser}
                </p>
              </div>
              <div className="bg-gradient-to-r from-pink-500 to-purple-500 p-3 rounded-full">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="group relative">
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-600 to-orange-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
          <div className="relative bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-yellow-500/50 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-2">Revenue</p>
                <p className="text-xl font-bold text-white">
                  {formatCurrency(
                    dashboardData?.revenue.totalRevenueDashboard || 0
                  )}
                </p>
              </div>
              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-3 rounded-full">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-gray-900 rounded-xl border border-gray-800 p-6 hover:border-purple-500/30 transition-all duration-300">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-lg">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white">Revenue to day</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9CA3AF" />
              <YAxis
                tickFormatter={(value) => `${value / 1000000}M`}
                stroke="#9CA3AF"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1F2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  color: "#fff",
                }}
                formatter={(value: number) => [
                  formatCurrency(value),
                  "Doanh thu",
                ]}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="url(#revenueGradient)"
                strokeWidth={3}
                dot={{ fill: "#8b5cf6", strokeWidth: 2, r: 6 }}
              />
              <defs>
                <linearGradient
                  id="revenueGradient"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="0"
                >
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-gray-900 rounded-xl border border-gray-800 p-6 hover:border-green-500/30 transition-all duration-300">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-gradient-to-r from-green-500 to-teal-500 p-2 rounded-lg">
              <Star className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white">
              Best selling product
            </h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={productData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ value }) => `${value}`}
              >
                {productData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1F2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-gray-900 rounded-xl border border-gray-800 p-6 hover:border-cyan-500/30 transition-all duration-300">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-2 rounded-lg">
            <BarChart className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-white">
            Number of orders per day
          </h3>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1F2937",
                border: "1px solid #374151",
                borderRadius: "8px",
                color: "#fff",
              }}
              formatter={(value: number) => [value, "Đơn hàng"]}
            />
            <Bar
              dataKey="orders"
              fill="url(#orderGradient)"
              radius={[4, 4, 0, 0]}
            />
            <defs>
              <linearGradient id="orderGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#0891b2" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-gray-900 rounded-xl border border-gray-800 p-6 hover:border-purple-500/30 transition-all duration-300">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-white">
            Best selling product details
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-4 px-6 text-gray-400 font-medium">
                  Product
                </th>
                <th className="text-left py-4 px-6 text-gray-400 font-medium">
                  Storage
                </th>
                <th className="text-left py-4 px-6 text-gray-400 font-medium">
                  Selled
                </th>
                <th className="text-left py-4 px-6 text-gray-400 font-medium">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {dashboardData?.revenue.result[0]?.product.map(
                (product, index) => (
                  <tr
                    key={product.productId}
                    className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-3 h-3 rounded-full bg-gradient-to-r ${
                            index === 0
                              ? "from-purple-500 to-pink-500"
                              : index === 1
                              ? "from-cyan-500 to-blue-500"
                              : "from-green-500 to-teal-500"
                          }`}
                        ></div>
                        <span className="text-white font-medium">
                          {product.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="bg-gradient-to-r from-gray-700 to-gray-600 px-3 py-1 rounded-full text-sm text-gray-300">
                        {product.storage}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-white font-semibold text-lg">
                        {product.totalProductSold}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex space-x-2">
                        <button className="text-gray-400 hover:text-cyan-400 transition-colors p-2 hover:bg-gray-800 rounded-lg">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="text-gray-400 hover:text-purple-400 transition-colors p-2 hover:bg-gray-800 rounded-lg">
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
