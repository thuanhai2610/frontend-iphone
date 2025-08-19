'use client'

import { useState, useCallback } from 'react';

interface PaginationState {
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  resetPagination: () => void;
}

export const usePagination = (initialPage: number = 1): PaginationState => {
  const [currentPage, setCurrentPage] = useState(initialPage);

  const resetPagination = useCallback(() => {
    setCurrentPage(initialPage);
  }, [initialPage]);

  return {
    currentPage,
    setCurrentPage,
    resetPagination,
  };
};