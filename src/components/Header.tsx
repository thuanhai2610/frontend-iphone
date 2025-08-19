// src/components/Header.tsx
'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { ShoppingCart, Menu, X, Search, User, LogOut } from 'lucide-react'
import { useCart } from '@/context/CartContext'

// Define user type
interface UserData {
  id?: string | number
  fullName?: string
  username?: string
  email: string
  name?: string
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState<UserData | null>(null)
  const { getTotalItems } = useCart()
  const totalItems = getTotalItems()
      const username = typeof window !== 'undefined' ? localStorage.getItem('username') : null


  useEffect(() => {
    const checkAuthStatus = () => {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
      if (token ) {
        try {
          setIsLoggedIn(true)
        } catch (error) {
          console.error('Error parsing user data:', error)
          localStorage.removeItem('token')
        }
      }
    }

    checkAuthStatus()

    if (typeof window !== 'undefined') {
      window.addEventListener('storage', checkAuthStatus)
      
      // Custom event listener for login/logout
      window.addEventListener('authStateChange', checkAuthStatus)

      return () => {
        window.removeEventListener('storage', checkAuthStatus)
        window.removeEventListener('authStateChange', checkAuthStatus)
      }
    }
  }, [])

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      setIsLoggedIn(false)
      setUser(null)
      setIsUserMenuOpen(false)
      
      // Dispatch custom event to notify other components
      window.dispatchEvent(new Event('authStateChange'))
      
      // Redirect to home page
      window.location.href = '/'
    }
  }

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <span className="font-bold text-xl">iP</span>
            </div>
            <span className="text-xl font-bold text-gray-800">iPhone Store</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium">
              Trang chủ
            </Link>
            <Link href="/products" className="text-gray-700 hover:text-blue-600 font-medium">
              Sản phẩm
            </Link>
            <div className="relative group">
              <button className="text-gray-700 hover:text-blue-600 font-medium flex items-center">
                iPhone
              </button>
              <div className="absolute top-full left-0 mt-1 w-48 bg-white shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-2">
                  <Link href="/items/category?q=iPhone 15 Series" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600">
                    iPhone 15 Series
                  </Link>
                  <Link href="/products?category=iPhone 14" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600">
                    iPhone 14 Series
                  </Link>
                  <Link href="/products?category=iPhone 13" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600">
                    iPhone 13 Series
                  </Link>
                </div>
              </div>
            </div>
            <Link href="/about" className="text-gray-700 hover:text-blue-600 font-medium">
              Về chúng tôi
            </Link>
            <Link href="https://front-end-portfolio-ten.vercel.app/dashboard" className="text-gray-700 hover:text-blue-600 font-medium">
              Liên hệ
            </Link>
          </nav>

          {/* Search, Auth, User, Cart */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="hidden md:flex relative">
              <input
                type="text"
                placeholder="Tìm kiếm sản phẩm..."
                className="w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>

            {/* Authentication Buttons or User Menu */}
            {!isLoggedIn ? (
              <div className="hidden md:flex items-center space-x-3">
                <Link 
                  href="/login"
                  className="px-4 py-2 text-blue-600 hover:text-blue-700 font-medium"
                >
                  Đăng nhập
                </Link>
                <Link 
                  href="/register"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
                >
                  Đăng ký
                </Link>
              </div>
            ) : (
              <>
                {/* User Menu */}
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 p-2 rounded-full hover:bg-gray-100"
                  >
                    <User className="w-6 h-6" />
                    <span className="hidden md:block text-sm font-medium">
                      {username || 'User'}
                    </span>
                  </button>

                  {/* User Dropdown */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 top-full mt-1 w-48 bg-white shadow-lg rounded-lg border border-gray-200">
                      <div className="py-2">
                        <div className="px-4 py-2 border-b border-gray-100">
                          <p className="text-sm font-medium text-gray-900">
                      {username || 'User'}
                          </p>
                          <p className="text-xs text-gray-500">{user?.email}</p>
                        </div>
                        <Link
                          href="/profile"
                          className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 text-sm"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          Thông tin cá nhân
                        </Link>
                        <Link
                          href="/order"
                          className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 text-sm"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          Đơn hàng của tôi
                        </Link>
                        <Link
                          href="/settings"
                          className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 text-sm"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          Cài đặt
                        </Link>
                        <hr className="my-1" />
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 text-sm flex items-center space-x-2"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Đăng xuất</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Cart - Only show when logged in */}
                <Link 
                  href="/cart" 
                  className="relative text-gray-700 hover:text-blue-600 p-2 rounded-full hover:bg-gray-100"
                >
                  <ShoppingCart className="w-6 h-6" />
                  {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </Link>
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700 hover:text-blue-600 p-2"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-4">
              {/* Mobile Search */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Tìm kiếm sản phẩm..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>

              {/* Mobile Menu Items */}
              <Link 
                href="/" 
                className="text-gray-700 hover:text-blue-600 font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Trang chủ
              </Link>
              <Link 
                href="/products" 
                className="text-gray-700 hover:text-blue-600 font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Sản phẩm
              </Link>
              <div className="pl-4 space-y-2">
                <Link 
                  href="/products?category=iPhone 15" 
                  className="block text-gray-600 hover:text-blue-600 py-1"
                  onClick={() => setIsMenuOpen(false)}
                >
                  iPhone 15 Series
                </Link>
                <Link 
                  href="/products?category=iPhone 14" 
                  className="block text-gray-600 hover:text-blue-600 py-1"
                  onClick={() => setIsMenuOpen(false)}
                >
                  iPhone 14 Series
                </Link>
                <Link 
                  href="/products?category=iPhone 13" 
                  className="block text-gray-600 hover:text-blue-600 py-1"
                  onClick={() => setIsMenuOpen(false)}
                >
                  iPhone 13 Series
                </Link>
              </div>
              <Link 
                href="/about" 
                className="text-gray-700 hover:text-blue-600 font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Về chúng tôi
              </Link>
              <Link 
                href="/contact" 
                className="text-gray-700 hover:text-blue-600 font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Liên hệ
              </Link>

              {/* Mobile Auth Section */}
              {!isLoggedIn ? (
                <div className="pt-4 border-t border-gray-200 space-y-3">
                  <Link 
                    href="/login"
                    className="block text-center py-2 px-4 text-blue-600 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Đăng nhập
                  </Link>
                  <Link 
                    href="/register"
                    className="block text-center py-2 px-4 bg-blue-600 text-white rounded-lg font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Đăng ký
                  </Link>
                </div>
              ) : (
                <div className="pt-4 border-t border-gray-200 space-y-3">
                  <div className="px-4 py-2 bg-gray-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-900">
                      {user?.fullName ||'User'}
                    </p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                  </div>
                  <Link
                    href="/profile"
                    className="block text-gray-700 hover:text-blue-600 py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Thông tin cá nhân
                  </Link>
                  <Link
                    href="/orders"
                    className="block text-gray-700 hover:text-blue-600 py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Đơn hàng của tôi
                  </Link>
                  <Link
                    href="/cart"
                    className="block text-gray-700 hover:text-blue-600 py-2 flex items-center justify-between"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span>Giỏ hàng</span>
                    {totalItems > 0 && (
                      <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                        {totalItems}
                      </span>
                    )}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left text-red-600 hover:text-red-700 py-2 flex items-center space-x-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Đăng xuất</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}