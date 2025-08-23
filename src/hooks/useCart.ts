'use client'

import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

export const useCart = () => {
  const [cartLoading, setCartLoading] = useState<string | null>(null);
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';
  const addToCart = async (productId: string, color: string, quantity: number ) => {
    setCartLoading(productId);
    const token = localStorage.getItem('token')
    try {
      const res = await axios.post(
        `${API_BASE_URL}/cart/`,
        {
          productId,
          variant: { color, quantity },
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          }
        }
      );
      const data =  res.data; 
      if(data.success = false || data.statusCode === 400 ){
        toast.error(data.message || 'Add Error!')
      } else {
      toast.success(`Added ${quantity} products in cart!`);

      }
    } catch (error: any) {
      throw error; 
    } finally {
      setCartLoading(null);
    }
  };

  return { addToCart, cartLoading };
};
