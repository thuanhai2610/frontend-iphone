// components/products/ProductsToolbar.tsx
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import { ViewModeToggle } from '@/components/ViewModeToggle';

interface Filters {
  category: string;
  name: string;
  color: string;
  storage: string;
  sort: 'asc' | 'desc' | '';
}

interface ProductsToolbarProps {
  setShowFilters: (show: boolean) => void;
  totalProducts: number;
  productsLength: number;
  currentPage: number;
  totalPages: number;
  filters: Filters;
  updateFilter: (key: keyof Filters, value: string) => void;
  viewMode: 'grid' | 'list';
  setViewMode: (mode: 'grid' | 'list') => void;
}

export default function ProductsToolbar({ 
  setShowFilters, 
  totalProducts, 
  productsLength, 
  currentPage, 
  totalPages, 
  filters, 
  updateFilter, 
  viewMode, 
  setViewMode 
}: ProductsToolbarProps) {
  return (
    <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setShowFilters(true)}
          className="lg:hidden flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-200 border border-gray-200"
        >
          <SlidersHorizontal className="w-5 h-5" />
          <span className="font-medium">Filter</span>
        </button>
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-gray-900">
            {totalProducts || productsLength} Product
          </span>
          {totalPages && (
            <span className="text-gray-500 bg-gray-100 px-3 py-1 rounded-full text-sm font-medium">
              Page {currentPage}/{totalPages}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <select
            value={filters.sort}
            onChange={(e) => updateFilter('sort', e.target.value)}
            className="appearance-none bg-white/80 border border-gray-200 rounded-xl px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-medium text-gray-700 hover:bg-white transition-all duration-200"
          >
            <option value="asc">Low price → high</option>
            <option value="desc">High price → Low</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        <ViewModeToggle viewMode={viewMode} setViewMode={setViewMode} />
      </div>
    </div>
  );
}