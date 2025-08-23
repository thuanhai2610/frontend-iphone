// components/products/ProductsSidebar.tsx
import { SlidersHorizontal, Search } from 'lucide-react';
import { FilterSection } from '@/components/FilterSection';
import { RadioFilterSection } from '@/components/RadioFilterSection';

interface CategoryOption {
  value: string;
  label: string;
}

interface Filters {
  category: string;
  name: string;
  color: string;
  storage: string;
  sort: 'asc' | 'desc' | '';
}

interface ProductsSidebarProps {
  showFilters: boolean;
  setShowFilters: (show: boolean) => void;
  searchInput: string;
  filters: Filters;
  updateFilter: (key: keyof Filters, value: string) => void;
  categoryOptions: CategoryOption[];
  colors: string[];
  storages: string[];
}

export default function ProductsSidebar({ 
  showFilters, 
  setShowFilters, 
  searchInput, 
  filters, 
  updateFilter,
  categoryOptions,
  colors,
  storages 
}: ProductsSidebarProps) {
  return (
    <div className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
      <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 sticky top-4">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-blue-600" />
            Filter
          </h3>
          <button
            onClick={() => setShowFilters(false)}
            className="lg:hidden p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-all duration-200"
          >
            ✕
          </button>
        </div>

        <FilterSection title="Search for products">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => updateFilter('name', e.target.value)}
              placeholder="Enter product name..."
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
            />
          </div>
        </FilterSection>

        <RadioFilterSection
          title="Product line"
          options={categoryOptions.map(cat => cat.value)}
          labels={categoryOptions.map(cat => cat.label)}
          selected={filters.category}
          onChange={(value) => updateFilter('category', value)}
          name="category"
        />

        <RadioFilterSection
          title="Color"
          options={['', ...colors]}
          labels={['All', ...colors]}
          selected={filters.color}
          onChange={(value) => updateFilter('color', value)}
          name="color"
        />

        <RadioFilterSection
          title="Storage"
          options={['', ...storages]}
          labels={['All', ...storages]}
          selected={filters.storage}
          onChange={(value) => updateFilter('storage', value)}
          name="storage"
        />
      </div>
    </div>
  );
}