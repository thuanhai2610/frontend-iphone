import ProductCard from "./ProductCard";


export const ProductsDisplay = ({ 
  products, 
  viewMode,
  isLoading
}: { 
  products: any[];
  viewMode: 'grid' | 'list';
  isLoading: boolean;
}) => {
  if (products.length === 0 && !isLoading) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">📱</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Không tìm thấy sản phẩm</h3>
        <p className="text-gray-600">Thử thay đổi bộ lọc để xem thêm sản phẩm</p>
      </div>
    );
  }

  return (
    <div className={viewMode === 'grid' 
      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3' 
      : 'space-y-6'
    }>
      {isLoading && products.length > 0 && (
        [...Array(3)].map((_, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm p-3 animate-pulse max-w-[240px]">
            <div className="aspect-square bg-gray-200 rounded" />
            <div className="space-y-1.5 mt-2">
              <div className="h-3 bg-gray-200 rounded w-3/4" />
              <div className="h-2 bg-gray-200 rounded w-1/2" />
              <div className="h-5 bg-gray-200 rounded" />
            </div>
          </div>
        ))
      )}
      {products.map(product => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
};