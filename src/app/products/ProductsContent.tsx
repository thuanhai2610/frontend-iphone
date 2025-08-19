'use client'

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { ChevronDown, SlidersHorizontal, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ErrorView from '@/components/Error';
import { useProducts } from '@/hooks/useProduct';
import { usePagination } from '@/hooks/usePagination';
import { FilterSection } from '@/components/FilterSection';
import { RadioFilterSection } from '@/components/RadioFilterSection';
import { ViewModeToggle } from '@/components/ViewModeToggle';
import { ProductsDisplay } from '@/components/ProductDisplay';
import { Product } from '@/lib/types';

// Custom CSS for smooth skeleton animation
const skeletonStyles = `
  @keyframes softPulse {
    0% { opacity: 0.6; transform: scale(0.98); }
    50% { opacity: 0.9; transform: scale(1); }
    100% { opacity: 0.6; transform: scale(0.98); }
  }
  .skeleton-pulse {
    animation: softPulse 2s ease-in-out infinite;
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .fade-in {
    animation: fadeIn 0.5s ease-out forwards;
  }
`;

const SkeletonLoader = ({ viewMode }: { viewMode: 'grid' | 'list' }) => {
  const skeletonCount = 6;

  return (
    <>
      <style>{skeletonStyles}</style>
      <div
        className={`skeleton-pulse ${
          viewMode === 'grid'
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
            : 'space-y-4'
        }`}
      >
        {Array.from({ length: skeletonCount }).map((_, index) => (
          <div
            key={index}
            className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 ${
              viewMode === 'grid' ? 'h-80' : 'h-32 flex gap-4'
            }`}
          >
            {viewMode === 'grid' ? (
              <>
                <div className="h-40 w-full bg-gray-200 rounded-md mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </>
            ) : (
              <>
                <div className="h-24 w-24 bg-gray-200 rounded-md"></div>
                <div className="flex-1 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default function ProductsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams?.get('category') || '';

  const [filters, setFilters] = useState({
    category: categoryParam,
    name: '',
    color: '',
    storage: '',
    sort: '' as 'asc' | 'desc',
  });

  const [searchInput, setSearchInput] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const { currentPage, setCurrentPage, resetPagination } = usePagination(1);
  const limit = 6;
  const [isMinLoading, setIsMinLoading] = useState(false);

  const { products, loading, error, totalPages, totalProducts, refetch } = useProducts(
    currentPage,
    limit,
    filters.name,
    filters.color,
    filters.storage,
    filters.sort
  );

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters((prev) => ({ ...prev, name: searchInput.trim() }));
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Reset page and trigger min loading when filters change
  useEffect(() => {
    resetPagination();
    setIsMinLoading(true);
    const minLoadingTimer = setTimeout(() => setIsMinLoading(false), 800); // Increased for smoother feel
    return () => clearTimeout(minLoadingTimer);
  }, [filters, resetPagination]);

  // Update category from URL param
  useEffect(() => {
    setFilters((prev) => ({ ...prev, category: categoryParam }));
  }, [categoryParam]);

  // Enforce minimum loading time only when SWR is loading
  useEffect(() => {
    if (loading) {
      setIsMinLoading(true);
      const timer = setTimeout(() => setIsMinLoading(false), 800);
      return () => clearTimeout(timer);
    } else {
      setIsMinLoading(false);
    }
  }, [loading]);

  const updateFilter = (key: keyof typeof filters, value: string) => {
    if (key === 'name') {
      setSearchInput(value);
    } else {
      setFilters((prev) => ({ ...prev, [key]: value }));
    }
  };

  // Filter products by category (client-side)
  const filteredProducts = products.filter(
    (product: Product) => !filters.category || product.category === filters.category
  );

  // Hard-coded filter options
  const categories = [...new Set(products.map((p: Product) => p.category))].filter(
    Boolean
  ) as string[];
  const colors = ['White', 'Black', 'Yellow', 'Silver'];
  const storages = ['128GB', '256GB', '512GB', '1TB'];

  // Pagination component
  const Pagination = () => {
    if (!totalPages || totalPages <= 1) return null;

    const pageNumbers = [];
    const maxVisiblePages = 5;

    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    return (
      <div className="flex items-center justify-center gap-2 mt-8">
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1 || loading}
          className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
          Trước
        </button>

        {startPage > 1 && (
          <>
            <button
              onClick={() => setCurrentPage(1)}
              className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              1
            </button>
            {startPage > 2 && <span className="px-2 text-gray-500">...</span>}
          </>
        )}

        {pageNumbers.map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            disabled={loading}
            className={`px-3 py-2 text-sm font-medium rounded-md border ${
              currentPage === page
                ? 'bg-blue-600 text-white border-blue-600'
                : 'text-gray-700 bg-white border-gray-300 hover:bg-gray-50'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {page}
          </button>
        ))}

        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <span className="px-2 text-gray-500">...</span>}
            <button
              onClick={() => setCurrentPage(totalPages)}
              className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              {totalPages}
            </button>
          </>
        )}

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages || loading}
          className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Tiếp
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    );
  };

  if (error) {
    console.error('Error in ProductsContent:', error);
    return <ErrorView message={error} retry={refetch} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">{filters.category || 'Tất cả sản phẩm'}</h1>
        <p className="text-gray-600 mb-6">Khám phá bộ sưu tập iPhone với công nghệ tiên tiến nhất</p>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Bộ lọc</h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="lg:hidden text-gray-500"
                >
                  ✕
                </button>
              </div>

              <FilterSection title="Tìm kiếm">
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => updateFilter('name', e.target.value)}
                  placeholder="Tìm theo tên sản phẩm"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </FilterSection>

              <RadioFilterSection
                title="Danh mục"
                options={['', ...categories]}
                labels={['Tất cả', ...categories]}
                selected={filters.category}
                onChange={(value) => updateFilter('category', value)}
                name="category"
              />

              <RadioFilterSection
                title="Màu sắc"
                options={['', ...colors]}
                labels={['Tất cả', ...colors]}
                selected={filters.color}
                onChange={(value) => updateFilter('color', value)}
                name="color"
              />

              <RadioFilterSection
                title="Dung lượng"
                options={['', ...storages]}
                labels={['Tất cả', ...storages]}
                selected={filters.storage}
                onChange={(value) => updateFilter('storage', value)}
                name="storage"
              />
            </div>
          </div>

          <div className="flex-1 relative">
            {/* Loading Overlay */}
            {(isMinLoading || loading) && filteredProducts.length === 0 && (
              <div className="absolute inset-0 bg-gray-50/70 flex items-center justify-center z-10 transition-opacity duration-500">
                <div className="flex flex-col items-center">
                  <Loader2 className="w-8 h-8 text-blue-600 animate-spin [animation-duration:1.5s]" />
                  <span className="mt-2 text-gray-600">Đang tải sản phẩm...</span>
                </div>
              </div>
            )}

            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setShowFilters(true)}
                  className="lg:hidden flex items-center gap-2 text-gray-700 hover:text-blue-600"
                >
                  <SlidersHorizontal className="w-5 h-5" />
                  <span>Bộ lọc</span>
                </button>
                <span>
                  {totalProducts ? `${totalProducts} sản phẩm` : `${filteredProducts.length} sản phẩm`}
                  {totalPages && (
                    <span className="text-gray-500 ml-2">
                      (Trang {currentPage}/{totalPages})
                    </span>
                  )}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative">
                  <select
                    value={filters.sort}
                    onChange={(e) => updateFilter('sort', e.target.value)}
                    className="appearance-none bg-white border border-gray-300 rounded-md px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="asc">Giá thấp → cao</option>
                    <option value="desc">Giá cao → thấp</option>
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>

                <ViewModeToggle viewMode={viewMode} setViewMode={setViewMode} />
              </div>
            </div>

            <div className="relative transition-opacity duration-500">
              {(isMinLoading || loading) && filteredProducts.length === 0 ? (
                <SkeletonLoader viewMode={viewMode} />
              ) : filteredProducts.length === 0 ? (
                <div className="text-center text-gray-500 py-8 fade-in">
                  Không tìm thấy sản phẩm phù hợp với bộ lọc.
                </div>
              ) : (
                <div className="fade-in">
                  <ProductsDisplay
                    products={filteredProducts}
                    viewMode={viewMode}
                    isLoading={isMinLoading}
                  />
                </div>
              )}
            </div>

            <Pagination />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}