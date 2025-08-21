import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/lib/types'
import { ShoppingCart, Eye, Star } from 'lucide-react'
import { usePageTransition } from '@/hooks/usePageTransition'
import { useCart } from '@/hooks/useCart'

interface ProductCardProps {
  product: Product
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { transitionTo, isTransitioning } = usePageTransition({ slideDirection: 'right', duration: 400 })
  const { cartLoading } = useCart()
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  const isAuthenticated = !!token

  const defaultVariant = product.varian?.[0]

  if (!defaultVariant) {
    return (
      <div className="bg-white rounded-xl shadow-sm border p-6 text-center text-gray-500">
        <div className="w-16 h-16 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
          <ShoppingCart className="w-8 h-8 text-gray-400" />
        </div>
        <p className="text-sm font-medium">Product information is not available yet.</p>
      </div>
    )
  }

  const getColorStyle = (color: string) => {
    const colorLower = color?.toString().toLowerCase().trim()
    
    if (colorLower === 'white') return 'bg-white border-gray-300'
    if (colorLower === 'black') return 'bg-black border-gray-700'
    if (colorLower === 'yellow') return 'bg-yellow-400 border-yellow-500'
    if (colorLower === 'silver') return 'bg-gradient-to-br from-gray-300 to-gray-400 border-gray-400'
    
    return 'bg-red-500 border-red-600'
  }

  const originalPrice = Math.round(defaultVariant.price * 1.15)
  const discountPercentage = Math.round(((originalPrice - defaultVariant.price) / originalPrice) * 100)
  const isNew = new Date(product.createdAt) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
  const totalStock = product.varian.reduce((sum, variant) => sum + variant.quantity, 0)

  return (
    <div className="group bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all duration-300 overflow-hidden">
      <div className="relative">
       {isAuthenticated ? (
          <Link href={`/items/${product._id}`} className="block">
            <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
              <Image
                src={defaultVariant.images}
                alt={product.name}
                fill
                loading="lazy"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/300x300?text=No+Image')}
              />
              
              {/* Overlay for out of stock */}
              {totalStock === 0 && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <div className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg">
                    Out of stock
                  </div>
                </div>
              )}
            </div>
          </Link>
        ) : (
          <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
            <Image
              src={defaultVariant.images}
              alt={product.name}
              fill
              loading="lazy"
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
              className="object-cover"
              onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/300x300?text=No+Image')}
            />
            
            {/* Overlay for out of stock */}
            {totalStock === 0 && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <div className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg">
                  Out of stock
                </div>
              </div>
            )}
            {/* Overlay for non-authenticated users */}
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <div className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg">
                Login Required
              </div>
            </div>
          </div>
        )}

        <div className="absolute top-3 left-3 space-y-2">
          {isNew && (
            <span className="inline-flex items-center bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
              New
            </span>
          )}
          {discountPercentage > 0 && (
            <span className="inline-flex items-center bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
              -{discountPercentage}%
            </span>
          )}
        </div>

        {/* Stock warning */}
        {totalStock <= 5 && totalStock > 0 && (
          <span className="absolute top-3 right-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
            Still {totalStock}
          </span>
        )}

        {/* Quick Actions */}
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <div className="flex gap-2">
            <button
              onClick={() => transitionTo(`/items/${product._id}`)}
              disabled={isTransitioning || !isAuthenticated}
              className="bg-white/90 backdrop-blur-sm text-gray-700 p-2 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-200 shadow-lg disabled:opacity-50"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={() => window.location.href = `/items/${product._id}`}
              disabled={cartLoading === product._id || !isAuthenticated}
              className="bg-white/90 backdrop-blur-sm text-gray-700 p-2 rounded-full hover:bg-green-600 hover:text-white transition-all duration-200 shadow-lg disabled:opacity-50"
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4 space-y-3">
        {/* Category */}
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full">
            {product.category}
          </span>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs text-gray-500">4.5</span>
          </div>
        </div>

        {/* Product Name */}
        <Link href={`/items/${product._id}`}>
          <h3 className="font-semibold text-gray-900 hover:text-blue-600 transition-colors line-clamp-2 text-sm leading-5">
            {product.name}
          </h3>
        </Link>

        {/* Specifications */}
        <div className="bg-gray-50 rounded-lg p-3 space-y-1.5">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
              <span className="text-gray-600 truncate">{product.specs.screen}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
              <span className="text-gray-600 truncate">{product.specs.chip}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
              <span className="text-gray-600 truncate">{product.specs.ram}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
              <span className="text-gray-600 truncate">{product.storage}</span>
            </div>
          </div>
        </div>

        {/* Colors */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-gray-500 font-medium">Color:</span>
          {product.varian.slice(0, 4).map((variant) => (
            <div key={variant._id} className="group/color relative">
              <div className={`w-5 h-5 rounded-full border-2 cursor-pointer hover:border-blue-400 transition-colors ${getColorStyle(variant.color)}`}></div>
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/color:opacity-100 transition-opacity whitespace-nowrap z-10">
                {variant.color}
              </div>
            </div>
          ))}
          {product.varian.length > 4 && (
            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
              +{product.varian.length - 4}
            </span>
          )}
        </div>

        {/* Price & Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <div className="space-y-1">
            <div className="text-lg font-bold text-gray-900">
              {formatPrice(defaultVariant.price)}
            </div>
            {discountPercentage > 0 && (
              <div className="text-xs text-gray-500 line-through">
                {formatPrice(originalPrice)}
              </div>
            )}
          </div>
          
          <button
            onClick={() => transitionTo(`/items/${product._id}`)}
            disabled={isTransitioning || totalStock === 0 || !isAuthenticated}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 transition-all duration-200 text-sm font-medium shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
          >
            {isTransitioning ? 'Moving...' : totalStock === 0 ? 'Sold out' : !isAuthenticated ? 'Login Required' : 'Detail'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard