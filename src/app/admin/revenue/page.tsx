"use client";

import { useState, useEffect } from "react";
import { Calendar, TrendingUp, Package, DollarSign } from "lucide-react";

type Period = "day" | "month" | "year";
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001";
export default function RevenueDashboard() {
  const [data, setData] = useState<RevenueData | null>(null);
  const [loading, setLoading] = useState(false);
  const [period, setPeriod] = useState<Period>("day");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState("");

  const fetchRevenue = async () => {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams();
      if (period === "day") {
        if (startDate) params.append("startDate", startDate);
        if (endDate) params.append("endDate", endDate);
      }
      const url = `${API_BASE_URL}/admin/revenue/${period}${
        params.toString() ? `?${params.toString()}` : ""
      }`;

      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
    

      const result = await response.json();
       if (!response.ok || result.statusCode === 403) {
    alert(result.message || "Bạn không có quyền truy cập");
    return null;
  }
      setData(result as RevenueData );
    } catch (err) {
      setError("Unable to load data. Please try again.");
      console.error("Error fetching revenue:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  const formatDate = (dateObj: {
    year: number;
    month: number;
    day?: number;
  }) => {
    if (period === "year") {
      return `${dateObj.year}`;
    } else if (period === "month") {
      return `${dateObj.month}/${dateObj.year}`;
    } else {
      return `${dateObj.day}/${dateObj.month}/${dateObj.year}`;
    }
  };

  const getTotalOrders = () => {
    if (!data?.result[0]?.revenue) return 0;
    return data.result[0].revenue.reduce(
      (sum, item) => sum + item.totalOrders,
      0
    );
  };

  const getTotalProducts = () => {
    if (!data?.result[0]?.product) return 0;
    return data.result[0].product.reduce(
      (sum, item) => sum + item.totalProductSold,
      0
    );
  };

  useEffect(() => {
    const today = new Date();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    setStartDate(firstDayOfMonth.toISOString().split("T")[0]);
    setEndDate(today.toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    if (startDate && endDate) {
      fetchRevenue();
    }
  }, [period, startDate, endDate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-white">Revenue Statistics</h1>
          <p className="text-slate-300">Track and analyze store sales</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Time period
              </label>
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value as Period)}
                className="w-full px-4 py-2 bg-white/20 border border-white/20 rounded-lg text-black focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="day">By day</option>
                <option value="month">By month</option>
                <option value="year">By year</option>
              </select>
            </div>
            {period === "day" && (
              <>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    To
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    From
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </>
            )}
            <button
              onClick={fetchRevenue}
              disabled={loading}
              className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 disabled:opacity-50 font-medium"
            >
              {loading ? "Loading..." : "Update"}
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-100 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {data && (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 backdrop-blur-md rounded-2xl p-6 border border-blue-500/30">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-200 text-sm font-medium">
                      Total Revenue
                    </p>
                    <p className="text-2xl font-bold text-white">
                      {formatCurrency(data.totalRevenueDashboard)}
                    </p>
                  </div>
                  <DollarSign className="h-8 w-8 text-blue-300" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 backdrop-blur-md rounded-2xl p-6 border border-green-500/30">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-200 text-sm font-medium">
                      Total orders
                    </p>
                    <p className="text-2xl font-bold text-white">
                      {getTotalOrders()}
                    </p>
                  </div>
                  <Calendar className="h-8 w-8 text-green-300" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 backdrop-blur-md rounded-2xl p-6 border border-purple-500/30">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-200 text-sm font-medium">
                      Product sell
                    </p>
                    <p className="text-2xl font-bold text-white">
                      {getTotalProducts()}
                    </p>
                  </div>
                  <Package className="h-8 w-8 text-purple-300" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 backdrop-blur-md rounded-2xl p-6 border border-orange-500/30">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-200 text-sm font-medium">
                      Average Daily Revenue
                    </p>
                    <p className="text-2xl font-bold text-white">
                      {data.result[0]?.revenue.length > 0
                        ? formatCurrency(
                            data.totalRevenueDashboard /
                              data.result[0].revenue.length
                          )
                        : formatCurrency(0)}
                    </p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-orange-300" />
                </div>
              </div>
            </div>

            {/* Revenue Table */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden">
              <div className="px-6 py-4 border-b border-white/20">
                <h2 className="text-xl font-semibold text-white">
                  Revenue Details
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                        Time
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                        Revenue
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                        Total Order
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                        Revenue/Order
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {data.result[0]?.revenue.map((item, index) => (
                      <tr
                        key={index}
                        className="hover:bg-white/5 transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-white font-medium">
                          {formatDate(item._id)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-green-400 font-semibold">
                          {formatCurrency(item.totalRevenue)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-slate-300">
                          {item.totalOrders}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-blue-400">
                          {formatCurrency(item.totalRevenue / item.totalOrders)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Products Table */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden">
              <div className="px-6 py-4 border-b border-white/20">
                <h2 className="text-xl font-semibold text-white">
                  Product best selling
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                        Product
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                        Storage
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                        Total sell
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                        ID Product
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                        Product name
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {data.result[0]?.product.map((item, index) => (
                      <tr
                        key={index}
                        className="hover:bg-white/5 transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-white font-medium">
                          {item.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-slate-300">
                          {item.storage}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/20 text-green-300">
                            {item.totalProductSold}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-xs text-slate-400 font-mono">
                          {item.productId}
                        </td>
                         <td className="px-6 py-4 whitespace-nowrap text-xs text-slate-400 font-mono">
                          {item.name}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {!data && !loading && (
          <div className="text-center py-12">
            <Calendar className="h-16 w-16 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-400 text-lg">
              Select a time period to view sales statistics
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
