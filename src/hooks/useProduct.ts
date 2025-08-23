import {  useCallback, useMemo } from 'react';
import useSWR from 'swr';
import axios from 'axios';
import { Product } from '@/lib/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';


interface ProductsApiResponse {
  data: Product[];
  total: number;
  page: number;
  limit: number;
}


const fetcher = (url: string): Promise<ProductsApiResponse> => axios.get(url).then(res => res.data);

export function useProducts(
  page: number, 
  limit: number, 
  name?: string, 
  category?: string, 
  color?: string, 
  storage?: string, 
  sort?: 'asc' | 'desc'
) {
  
  const buildApiUrl = useCallback((currentPage: number) => {
    const params: any = { page: currentPage, limit };
    if (name?.trim()) params.name = name.trim();
    if (category?.trim()) params.category = category.trim();
    if (color) params.color = color;
    if (storage) params.storage = storage;
    if (sort) params.sort = sort;
    
    return `${API_BASE_URL}/product/all?${new URLSearchParams(params).toString()}`;
  }, [limit, name, category, color, storage, sort]);

  
  const swrKey = useMemo(() => {
    const params: any = { page, limit };
    if (name?.trim()) params.name = name.trim();
    if (category?.trim()) params.category = category.trim();
    if (color) params.color = color;
    if (storage) params.storage = storage;
    if (sort) params.sort = sort;
    
    return `products-${JSON.stringify(params)}`;
  }, [page, limit, name,category, color, storage, sort]);

  
  const { data, error, mutate, isLoading } = useSWR(
    swrKey,
    () => fetcher(buildApiUrl(page)),
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      revalidateIfStale: false,
      dedupingInterval: 30000, 
      onError: (err) => {
        console.error('SWR Error:', err);
      }
    }
  );

  const refetch = useCallback(() => {
    mutate();
  }, [mutate]);

  
  const products: Product[] = data?.data || [];
  const totalProducts: number = data?.total || 0;
  const totalPages: number = Math.ceil(totalProducts / limit);

  return { 
    products: products, 
    loading: isLoading,
    error: error?.response?.data?.message || error?.message || null, 
    totalPages,
    totalProducts,
    refetch 
  };
}