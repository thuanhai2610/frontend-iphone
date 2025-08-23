'use client'

import { useState, useMemo, useCallback } from 'react'
import Link from 'next/link'
import { Plus, Search, Filter, Edit, Trash2, Eye, Package, Loader2, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from "next/image"
import { Product } from '@/lib/types'
import { useProducts } from '@/hooks/useProduct'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001'

export default function AdminProducts() {
  const [searchTerm, setSearchTerm] = useState('')
  const [colorFilter, setColorFilter] = useState('')
  const [category, setCategory] = useState('')
  const [storageFilter, setStorageFilter] = useState('')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')
  const [currentPage, setCurrentPage] = useState(1)
  const limit = 10
  const { products, loading, error, totalPages, totalProducts, refetch } = useProducts(
    currentPage,
    limit,
    searchTerm,
    category,
    colorFilter,
    storageFilter,
    sortOrder
  )
  const filterOptions = useMemo(() => {
    const colors = new Set<string>()
    const categories = new Set<string>()
    const storages = new Set<string>()
    
    products.forEach(product => {
      product.varian?.forEach(variant => {
        if (variant.color) colors.add(variant.color)
      })
      if (product.storage) storages.add(product.storage)
    })
    
    return {
      colors: Array.from(colors).sort(),
      storages: Array.from(storages).sort()
    }
  }, [products])

  const formatCurrency = useCallback((amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount)
  }, [])

  const getMainImage = useCallback((product: Product) => {
    return product.varian?.[0]?.images || '/placeholder-image.jpg'
  }, [])

  const handleDeleteProduct = async (id: string) => {
    const token = localStorage.getItem('token')
    if (confirm('Are you sure you want to delete this product?')) {
      try {
        const response = await fetch(`${API_BASE_URL}/admin/product/${id}`, {
          method: 'DELETE',
            headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        })
        if (response.ok) {
          refetch()
        } else {
          throw new Error('Failed to delete product')
        }
      } catch (err) {
        console.error('Error deleting product:', err)
        alert('An error occurred while deleting the product.')
      }
    }
  }

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage)
    }
  }
  const handleFilterChange = useCallback((filterType: string, value: string) => {
    setCurrentPage(1)
    switch (filterType) {
      case 'search':
        setSearchTerm(value)
        break
         case 'category':
        setCategory(value)
        break
      case 'color':
        setColorFilter(value)
        break
      case 'storage':
        setStorageFilter(value)
        break
    }
  }, [])
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900">
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-blue-400" />
          <span className="ml-2 text-gray-300">Product is loading ...</span>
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
            <p className="text-lg font-semibold">An occurred</p>
            <p className="text-gray-400">{error}</p>
          </div>
          <button 
            onClick={refetch} 
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Product management</h1>
            <p className="text-gray-400 mt-2">Manage iPhone product list</p>
          </div>
          <Link 
            href="/admin/products/new"
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <Plus className="w-5 h-5" />
            Create Product
          </Link>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 mb-6 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Filter product..."
                value={searchTerm}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-200"
              />
            </div>
  
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={colorFilter}
                onChange={(e) => handleFilterChange('color', e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white appearance-none transition-all duration-200"
              >
                <option value="">Color</option>
                {filterOptions.colors.map(color => (
                  <option key={color} value={color}>{color}</option>
                ))}
              </select>
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={storageFilter}
                onChange={(e) => handleFilterChange('storage', e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white appearance-none transition-all duration-200"
              >
                <option value="">Storages</option>
                {filterOptions.storages.map(storage => (
                  <option key={storage} value={storage}>{storage}</option>
                ))}
              </select>
            </div>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
              className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all duration-200"
            >
              <option value="asc">Price: Small - Large</option>
              <option value="desc">Price: Large - Small</option>
            </select>
            <div className="flex items-center text-gray-300">
              <Package className="w-5 h-5 mr-2 text-blue-400" />
              {products.length} / {totalProducts} product
            </div>
          </div>
        </div>
        <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-750">
                <tr className="border-b border-gray-700">
                  <th className="text-left py-4 px-6 font-semibold text-white">Product</th>
                  <th className="text-left py-4 px-6 font-semibold text-white">Category</th>
                  <th className="text-left py-4 px-6 font-semibold text-white">Price</th>
                  <th className="text-left py-4 px-6 font-semibold text-white">Stock</th>
                  <th className="text-left py-4 px-6 font-semibold text-white">Variants</th>
                  <th className="text-left py-4 px-6 font-semibold text-white">Specs</th>
                  <th className="text-center py-4 px-6 font-semibold text-white">Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product, index) => (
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
                        <p className="text-sm text-gray-300">From <span className="text-green-400 font-semibold">{formatCurrency(product.minPrice)}</span></p>
                        <p className="text-sm text-gray-300">To<span className="text-green-400 font-semibold">{formatCurrency(product.maxPrice)}</span></p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 text-sm rounded-full font-medium ${
                        product.stock === 0 ? 'bg-red-900 text-red-200' :
                        product.stock <= 10 ? 'bg-yellow-900 text-yellow-200' :
                        'bg-green-900 text-green-200'
                      }`}>
                        {product.stock} product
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
                          href={`/items/${product._id}`}
                          target="_blank"
                          className="text-gray-400 hover:text-blue-400 transition-colors duration-200 transform hover:scale-110"
                          title="Details product"
                        >
                          <Eye className="w-5 h-5" />
                        </Link>
                        <Link
                          href={`/admin/products/updated/${product._id}`}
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

          {products.length === 0 && !loading && (
            <div className="text-center py-16">
              <Package className="w-20 h-20 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-xl mb-2">No products found</p>
              <p className="text-gray-500">Try changing filters or adding new products</p>
            </div>
          )}
        </div>
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row items-center justify-between mt-8 space-y-4 sm:space-y-0">
            <p className="text-gray-400">
             Page {currentPage} / {totalPages} - Show {products.length} on total{totalProducts} product.
            </p>
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="flex items-center px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Before
              </button>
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
              <button 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="flex items-center px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                After
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}