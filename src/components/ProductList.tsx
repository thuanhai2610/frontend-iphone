import { useProducts } from "@/hooks/useProduct"
import ProductCard from "./ProductCard"

interface ProductListProps {
  page?: number
  limit?: number
}

export const ProductList: React.FC<ProductListProps> = ({ page = 1, limit = 4 }) => {
  const { products, loading, error } = useProducts(page, limit)

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {[...Array(limit)].map((_, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-4 animate-pulse">
            <div className="aspect-square bg-gray-200 rounded" />
            <div className="space-y-2 mt-3">
              <div className="h-4 bg-gray-200 rounded w-3/4" />
              <div className="h-3 bg-gray-200 rounded w-1/2" />
              <div className="h-6 bg-gray-200 rounded" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500 mb-3">Lỗi: {error}</p>
        <button
          onClick={() => window.location.reload()}
          className="bg-red-600 text-white px-4 py-1.5 rounded-lg hover:bg-red-700"
        >
          Thử lại
        </button>
      </div>
    )
  }

  if (products.length === 0) {
    return <div className="text-center py-8 text-gray-500">Không có sản phẩm nào.</div>
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  )
}