'use client'

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ErrorView from '@/components/Error';
import { useProducts } from '@/hooks/useProduct';
import { usePagination } from '@/hooks/usePagination';
import { ProductsDisplay } from '@/components/ProductDisplay';

import SkeletonLoader from '@/components/ui/SkeletonLoader';
import LoadingOverlay from '@/components/ui/LoadingOverlay';
import EmptyState from '@/components/ui/EmptyState';
import ProductsHeader from './ProductHeader';
import { categoryOptions, colors, getCategoryLabel, storages } from '@/hooks/productCategories';
import ProductsSidebar from './ProductSlidebar';
import ProductsToolbar from './ProductToolbar';
import ProductsPagination from './ProductPagination';

interface Filters {
  category: string;
  name: string;
  color: string;
  storage: string;
  sort: 'asc' | 'desc';
}

const animationStyles = `
  @keyframes slideUp {
    from { 
      opacity: 0; 
      transform: translateY(20px); 
    }
    to { 
      opacity: 1; 
      transform: translateY(0); 
    }
  }
  
  .slide-up {
    animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }
`;

export default function ProductsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams?.get('category') || '';

  const [filters, setFilters] = useState<Filters>({
    category: categoryParam,
    name: '',
    color: '',
    storage: '',
    sort: 'asc' ,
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
    filters.category,
    filters.color,
    filters.storage,
    filters.sort 
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters((prev) => ({ ...prev, name: searchInput.trim() }));
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    resetPagination();
    setIsMinLoading(true);
    const minLoadingTimer = setTimeout(() => setIsMinLoading(false), 1000); 
    return () => clearTimeout(minLoadingTimer);
  }, [filters, resetPagination]);

  useEffect(() => {
    setFilters((prev) => ({ ...prev, category: categoryParam }));
  }, [categoryParam]);

  useEffect(() => {
    if (loading) {
      setIsMinLoading(true);
      const timer = setTimeout(() => setIsMinLoading(false), 1000);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setIsMinLoading(false), 300);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  const updateFilter = (key: keyof Filters, value: string) => {
    if (key === 'name') {
      setSearchInput(value);
    } else {
      setFilters((prev) => ({ ...prev, [key]: value }));
    }
  };

  if (error) {
    console.error('Error in ProductsContent:', error);
    return <ErrorView message={error} retry={refetch} />;
  }

  return (
    <>
      <style>{animationStyles}</style>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <Header />
        <div className="container mx-auto px-4 py-8">
          
          <ProductsHeader categoryLabel={getCategoryLabel(filters.category)} />

          <div className="flex flex-col lg:flex-row gap-8">
            
            <ProductsSidebar
              showFilters={showFilters}
              setShowFilters={setShowFilters}
              searchInput={searchInput}
              filters={filters}
              updateFilter={updateFilter}
              categoryOptions={categoryOptions}
              colors={colors}
              storages={storages}
            />
            <div className="flex-1 relative">
              
              <LoadingOverlay 
                isVisible={(isMinLoading || loading) && products.length === 0} 
              />
              <ProductsToolbar
                setShowFilters={setShowFilters}
                totalProducts={totalProducts}
                productsLength={products.length}
                currentPage={currentPage}
                totalPages={totalPages}
                filters={filters}
                updateFilter={updateFilter}
                viewMode={viewMode}
                setViewMode={setViewMode}
              />
              <div className="relative transition-all duration-500">
                {(isMinLoading || loading) && products.length === 0 ? (
                  <SkeletonLoader viewMode={viewMode} />
                ) : products.length === 0 ? (
                  <EmptyState />
                ) : (
                  <div className="slide-up">
                    <ProductsDisplay
                      products={products}
                      viewMode={viewMode}
                      isLoading={isMinLoading}
                    />
                  </div>
                )}
              </div>

              <ProductsPagination
                currentPage={currentPage}
                totalPages={totalPages}
                loading={loading}
                onPageChange={setCurrentPage}
              />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}