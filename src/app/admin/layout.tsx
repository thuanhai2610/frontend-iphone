"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  BarChart3,
  ShoppingCart,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  User,
  Moon,
  Sun,
} from "lucide-react";
import { useState, useEffect } from "react";
const navigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Sản phẩm", href: "/admin/products", icon: Package },
  { name: "Đơn hàng", href: "/admin/orders", icon: ShoppingCart },
  { name: "Doanh thu", href: "/admin/revenue", icon: BarChart3 },
  { name: "Khách hàng", href: "/admin/customers", icon: Users },
  { name: "Cài đặt", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("vi-VN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    // Xóa token và redirect về trang login
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex bg-black text-white">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-75 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-gradient-to-b from-gray-900 via-gray-900 to-black shadow-2xl transform transition-transform duration-300 ease-in-out border-r border-gray-800
      ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
      lg:translate-x-0`}
      >
        {/* Logo Section */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 blur-xl"></div>
          <div className="relative flex items-center justify-between h-20 px-6 border-b border-gray-800">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl blur opacity-75"></div>
                <div className="relative bg-gradient-to-r from-purple-600 to-cyan-600 text-white p-3 rounded-xl">
                  <span className="font-bold text-xl">iP</span>
                </div>
              </div>
              <div>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  Admin Portal
                </span>
                <p className="text-xs text-gray-400">Management System</p>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Time Display */}
        <div className="px-6 py-4 border-b border-gray-800">
          <div className="bg-gray-800/50 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Thời gian hiện tại</p>
                <p className="text-lg font-mono text-cyan-400">{currentTime}</p>
              </div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6">
          <div className="space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <div key={item.name} className="relative group">
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 rounded-xl blur"></div>
                  )}
                  <Link
                    href={item.href}
                    className={`relative flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${
                      isActive
                        ? "bg-gradient-to-r from-purple-600/30 to-cyan-600/30 text-white border border-purple-500/50 shadow-lg"
                        : "text-gray-300 hover:bg-gray-800/50 hover:text-white hover:border-gray-700 border border-transparent"
                    }`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <div
                      className={`p-2 rounded-lg mr-3 transition-all duration-200 ${
                        isActive
                          ? "bg-gradient-to-r from-purple-500 to-cyan-500 text-white"
                          : "bg-gray-800 text-gray-400 group-hover:bg-gray-700 group-hover:text-white"
                      }`}
                    >
                      <item.icon className="w-4 h-4" />
                    </div>
                    <span className="flex-1">{item.name}</span>
                    {isActive && (
                      <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full"></div>
                    )}
                  </Link>
                </div>
              );
            })}
          </div>

          {/* User Profile & Logout */}
          <div className="mt-8 pt-6 border-t border-gray-800">
            <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 rounded-xl p-4 mb-4">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-gray-900"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    Admin User
                  </p>
                  <p className="text-xs text-gray-400">Quản trị viên</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-3 text-sm font-medium text-gray-300 rounded-xl hover:bg-red-900/20 hover:text-red-400 transition-all duration-200 group border border-transparent hover:border-red-500/30"
            >
              <div className="p-2 rounded-lg mr-3 bg-gray-800 text-gray-400 group-hover:bg-red-900/30 group-hover:text-red-400 transition-all duration-200">
                <LogOut className="w-4 h-4" />
              </div>
              Đăng xuất
            </button>
          </div>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col lg:ml-72">
        <div className="sticky top-0 z-30 bg-gray-900/80 backdrop-blur-xl border-b border-gray-800">
          {" "}
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="text-gray-400 hover:text-white lg:hidden p-2 hover:bg-gray-800 rounded-lg transition-colors"
                >
                  <Menu className="w-5 h-5" />
                </button>

                {/* Breadcrumb */}
                <div className="hidden sm:flex items-center space-x-2 text-sm">
                  <span className="text-gray-400">Admin</span>
                  <span className="text-gray-600">/</span>
                  <span className="text-white font-medium">
                    {navigation.find((item) => item.href === pathname)?.name ||
                      "Dashboard"}
                  </span>
                </div>
              </div>

              {/* Right side actions */}
              <div className="flex items-center space-x-4">
                {/* Search */}
                <div className="relative hidden md:block">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Tìm kiếm..."
                    className="bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  />
                </div>

                {/* Notifications */}
                <button className="relative p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors">
                  <Bell className="w-5 h-5" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
                </button>

                {/* Dark mode toggle */}
                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
                >
                  {isDarkMode ? (
                    <Sun className="w-5 h-5" />
                  ) : (
                    <Moon className="w-5 h-5" />
                  )}
                </button>

                {/* User Menu */}
                <div className="relative">
                  <button className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-lg">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">A</span>
                    </div>
                    <span className="hidden lg:block font-medium text-sm">
                      Admin User
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <main className="flex-1 bg-black ">
          <div className="p-4 lg:p-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
