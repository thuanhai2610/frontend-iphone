// constants/productCategories.ts
export interface CategoryOption {
  value: string;
  label: string;
}

export const categoryOptions: CategoryOption[] = [
  { value: '', label: 'All product' },
  { value: '15', label: 'iPhone 15 Series' },
  { value: '14', label: 'iPhone 14 Series' },
  { value: '13', label: 'iPhone 13 Series' },
  { value: '16', label: 'iPhone 16 Series' },
  { value: '12', label: 'iPhone 12 Series' },
  { value: '11', label: 'iPhone 11 Series' },
];

export const colors: string[] = [
  'White', 'Black', 'Yellow', 'Silver', 'Blue', 'Pink', 'Purple', 'Red'
];

export const storages: string[] = [
  '128GB', '256GB', '512GB', '1TB'
];

export const getCategoryLabel = (categoryValue: string): string => {
  const category = categoryOptions.find(cat => cat.value === categoryValue);
  return category?.label || 'All products';
};