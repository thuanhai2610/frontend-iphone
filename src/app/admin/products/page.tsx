// src/app/admin/products/page.tsx
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Plus, Search, Filter, Edit, Trash2, Eye, Package, Loader2, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from "next/image"
import { Product } from '@/lib/types'
export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [sortBy, setSortBy] = useState('name')
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalProducts, setTotalProducts] = useState(0)
  const [limit] = useState(10) // Items per page
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';

  const fetchProducts = async (page: number = 1, pageLimit: number = limit) => {
    try {
      setLoading(true)
      const response = await fetch(`${API_BASE_URL}/product/all?page=${page}&limit=${pageLimit}`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      
      // Handle different API response structures
      let productsArray: Product[] = []
      if (Array.isArray(data)) {
        productsArray = data
        setTotalPages(Math.ceil(data.length / pageLimit))
        setTotalProducts(data.length)
      } else if (data.products && Array.isArray(data.products)) {
        productsArray = data.products
        setTotalPages(data.totalPages || 1)
        setCurrentPage(data.currentPage || 1)
        setTotalProducts(data.totalProducts || productsArray.length)
      } else if (data.data && Array.isArray(data.data)) {
        productsArray = data.data
        setTotalPages(data.totalPages || 1)
        setTotalProducts(data.totalProducts || productsArray.length)
      } else {
        console.log('API Response structure:', data)
        throw new Error('API không trả về danh sách sản phẩm hợp lệ')
      }
      
      setProducts(productsArray)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra khi tải dữ liệu')
      console.error('Error fetching products:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts(currentPage, limit)
  }, [currentPage, limit])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount)
  }

  // Get the main image (first variant's image) for display
  const getMainImage = (product: Product) => {
    return product.varian?.[0]?.images || '/placeholder-image.jpg'
  }

  // Filter and sort products (client-side filtering)
  const filteredProducts = Array.isArray(products) ? products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.category.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = !categoryFilter || product.category === categoryFilter
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'price':
          return b.minPrice - a.minPrice
        case 'stock':
          return a.stock - b.stock
        case 'category':
          return a.category.localeCompare(b.category)
        case 'created':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        default:
          return 0
      }
    }) : []

  const categories = Array.isArray(products) ? [...new Set(products.map(product => product.category))] : []

  const handleDeleteProduct = async (productId: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      try {
        const response = await fetch(`${API_BASE_URL}/product/${productId}`, {
          method: 'DELETE'
        })
        if (response.ok) {
          // Refresh the current page
          fetchProducts(currentPage, limit)
        } else {
          throw new Error('Failed to delete product')
        }
      } catch (err) {
        console.error('Error deleting product:', err)
        alert('Có lỗi xảy ra khi xóa sản phẩm')
      }
    }
  }

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage)
    }
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900">
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-blue-400" />
          <span className="ml-2 text-gray-300">Đang tải sản phẩm...</span>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-900">
        <div className="text-center py-12">
          <div className="text-red-400 mb-4">
            <Package className="w-16 h-16 mx-auto mb-2" />
            <p className="text-lg font-semibold">Có lỗi xảy ra</p>
            <p className="text-gray-400">{error}</p>
          </div>
          <button 
            onClick={() => fetchProducts(currentPage, limit)} 
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Thử lại
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Quản lý sản phẩm</h1>
            <p className="text-gray-400 mt-2">Quản lý danh sách sản phẩm iPhone</p>
          </div>
          <Link 
            href="/admin/products/new"
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <Plus className="w-5 h-5" />
            Thêm sản phẩm
          </Link>
        </div>

        {/* Filters */}
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 mb-6 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Tìm kiếm sản phẩm..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-200"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white appearance-none transition-all duration-200"
              >
                <option value="">Tất cả danh mục</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all duration-200"
            >
              <option value="name">Sắp xếp theo tên</option>
              <option value="price">Sắp xếp theo giá</option>
              <option value="stock">Sắp xếp theo tồn kho</option>
              <option value="category">Sắp xếp theo danh mục</option>
              <option value="created">Sắp xếp theo ngày tạo</option>
            </select>

            {/* Results count */}
            <div className="flex items-center text-gray-300">
              <Package className="w-5 h-5 mr-2 text-blue-400" />
              {filteredProducts.length} / {totalProducts} sản phẩm
            </div>
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-750">
                <tr className="border-b border-gray-700">
                  <th className="text-left py-4 px-6 font-semibold text-white">Sản phẩm</th>
                  <th className="text-left py-4 px-6 font-semibold text-white">Danh mục</th>
                  <th className="text-left py-4 px-6 font-semibold text-white">Giá</th>
                  <th className="text-left py-4 px-6 font-semibold text-white">Tồn kho</th>
                  <th className="text-left py-4 px-6 font-semibold text-white">Variants</th>
                  <th className="text-left py-4 px-6 font-semibold text-white">Thông số</th>
                  <th className="text-center py-4 px-6 font-semibold text-white">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product, index) => (
                  <tr key={product._id} className={`border-b border-gray-700 transition-colors duration-200 ${
                    index % 2 === 0 ? 'bg-gray-800 hover:bg-gray-750' : 'bg-gray-825 hover:bg-gray-750'
                  }`}>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <Image 
                            src={getMainImage(product)} 
                            alt={product.name}
                            width={48}
                            height={48}
                            className="w-12 h-12 rounded-lg object-cover ring-2 ring-gray-600 transition-transform duration-200 hover:scale-105"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = '/placeholder-image.jpg';
                            }}
                          />
                        </div>
                        <div>
                          <p className="font-semibold text-white">{product.name}</p>
                          <p className="text-sm text-gray-400">{product.storage}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="px-3 py-1 text-xs font-medium bg-purple-900 text-purple-200 rounded-full">
                        {product.category}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div>
                        <p className="text-sm text-gray-300">Từ <span className="text-green-400 font-semibold">{formatCurrency(product.minPrice)}</span></p>
                        <p className="text-sm text-gray-300">Đến <span className="text-green-400 font-semibold">{formatCurrency(product.maxPrice)}</span></p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 text-sm rounded-full font-medium ${
                        product.stock === 0 ? 'bg-red-900 text-red-200' :
                        product.stock <= 10 ? 'bg-yellow-900 text-yellow-200' :
                        'bg-green-900 text-green-200'
                      }`}>
                        {product.stock} cái
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex flex-wrap gap-1">
                        {product.varian.map((variant) => (
                          <span
                            key={variant._id}
                            className={`px-2 py-1 text-xs rounded-full font-medium ${
                              variant.quantity === 0 ? 'bg-red-900 text-red-200' :
                              'bg-blue-900 text-blue-200'
                            }`}
                          >
                            {variant.color} ({variant.quantity})
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-sm text-gray-300 space-y-1">
                        <p className="text-cyan-400">{product.specs.screen}</p>
                        <p className="text-orange-400">{product.specs.chip}</p>
                        <p className="text-pink-400">{product.specs.ram}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-center space-x-3">
                        <Link
                          href={`/products/${product._id}`}
                          target="_blank"
                          className="text-gray-400 hover:text-blue-400 transition-colors duration-200 transform hover:scale-110"
                          title="Xem sản phẩm"
                        >
                          <Eye className="w-5 h-5" />
                        </Link>
                        <Link
                          href={`/admin/products/${product._id}`}
                          className="text-gray-400 hover:text-green-400 transition-colors duration-200 transform hover:scale-110"
                          title="Chỉnh sửa"
                        >
                          <Edit className="w-5 h-5" />
                        </Link>
                        <button
                          onClick={() => handleDeleteProduct(product._id)}
                          className="text-gray-400 hover:text-red-400 transition-colors duration-200 transform hover:scale-110"
                          title="Xóa"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredProducts.length === 0 && !loading && (
            <div className="text-center py-16">
              <Package className="w-20 h-20 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-xl mb-2">Không tìm thấy sản phẩm nào</p>
              <p className="text-gray-500">Thử thay đổi bộ lọc hoặc thêm sản phẩm mới</p>
            </div>
          )}
        </div>

        {/* Enhanced Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row items-center justify-between mt-8 space-y-4 sm:space-y-0">
            <p className="text-gray-400">
              Trang {currentPage} / {totalPages} - Hiển thị {filteredProducts.length} trên tổng số {totalProducts} sản phẩm
            </p>
            <div className="flex items-center space-x-2">
              {/* Previous Button */}
              <button 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="flex items-center px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Trước
              </button>

              {/* Page Numbers */}
              <div className="flex items-center space-x-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }

                  return (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        currentPage === pageNum
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'bg-gray-700 text-gray-300 hover:bg-gray-600 border border-gray-600'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              {/* Next Button */}
              <button 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="flex items-center px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                Sau
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}