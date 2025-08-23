'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { toast } from "react-hot-toast";
import { 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  CreditCard, 
  ShoppingBag,
  Calendar,
  User,
  ArrowRight,
  Package
} from 'lucide-react';
import { Cart } from '@/lib/dataCart';



export default function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [token, setToken] = useState<string | null>(null);
  const router = useRouter();
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';

  const updateQuantity = async (
    itemId: string,
    productId: string,
    variantId: string,
    action: "increment" | "decrement"
  ) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/cart/update-quantity/${productId}/${variantId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ action }),
        }
      );

      if (response.ok) {
        const updatedCart = await response.json();
           if(updatedCart.success === false || updatedCart.statusCode === 404){
          toast.error(updatedCart.message || 'Failed to updated!')
        }else {
           toast.success(
          action === "increment"
            ? "Increase the number of successful products!"
            : "Descrement the number of successful products!"
        );
        setCart(updatedCart)
        }
      } else {
        const errorData = await response.json();
        setError(errorData.message || "Failed to update quantity");
        toast.error(errorData.message || "Failed to update quantity!");
      }
    } catch (error) {
      console.error("Failed to update quantity:", error);
      setError("Failed to update quantity");
      toast.error("Failed to update quantity!");
    }
  };

  const removeItem = async (id: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/cart/item/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const updatedCart = await response.json();
        setCart(updatedCart);
         await fetchCart();
        toast.success("Product removed from cart!");
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to remove item');
        toast.error("Cannot delete product!");
      }
    } catch (error) {
      console.error('Failed to remove item:', error);
      setError('Failed to remove item');
      toast.error("Failed to remove item");
    }
  };

  const handlePayment = () => {
    if (!cart || cart.items.length === 0) {
      toast.error("Cart is empty!");
      return;
    }
    router.push('/payment');
  };

  const handleContinueShopping = () => {
    router.push('/products');
  };
 const fetchCart = async () => {
      const token = localStorage.getItem('token');
      setToken(token);
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE_URL}/cart`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch cart');
        }

        const data: Cart = await response.json();
        setCart(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };
  useEffect(() => {
   

    fetchCart();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex justify-center items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Cart is loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-pink-50 flex justify-center items-center">
        <div className="text-center p-8 bg-white rounded-2xl shadow-xl border border-red-100">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">An error occurred</h2>
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-colors"
          >
           Try again
          </button>
        </div>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 flex justify-center items-center">
        <div className="text-center p-8 bg-white rounded-2xl shadow-xl border border-gray-100 max-w-md mx-4">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-10 h-10 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Cart is empty</h2>
          <p className="text-gray-600 mb-6">You have no products in your shopping cart.</p>
          <button 
            onClick={handleContinueShopping}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Continue shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
            <ShoppingBag className="w-10 h-10 text-blue-600" />
            Your cart
          </h1>
          <p className="text-gray-600">Manage and review the products you have selected</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Package className="w-6 h-6" />
                  Product ({cart.items.length})
                </h2>
              </div>
              
              <div className="p-6">
                <div className="space-y-6">
                  {cart.items.map((item, index) => (
                    <div
                      key={item._id}
                      className={`flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-200 ${
                        index !== cart.items.length - 1 ? 'border-b border-gray-200' : ''
                      }`}
                    >
                      {/* Product Image */}
                      <div className="flex-shrink-0">
                        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-xl shadow-md overflow-hidden border-2 border-gray-100">
                          {item.variant.images ? (
                            <Image
                              src={item.variant.images}
                              alt={`${item.name} - ${item.variant.color}`}
                              width={96}
                              height={96}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.currentTarget.src = '/images/placeholder-product.jpg';
                              }}
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gray-200">
                              <Package className="w-8 h-8 text-gray-400" />
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {/* Product Details */}
                      <div className="flex-grow min-w-0">
                        <h3 className="text-lg font-bold text-gray-800 mb-2 truncate">{item.name}</h3>
                        <div className="space-y-2">
                          <p className="text-sm text-gray-600 flex items-center gap-2">
                            <span className="w-4 h-4 rounded-full border-2 border-gray-300" 
                                  style={{ backgroundColor: item.variant.color.toLowerCase() }}></span>
                           Color: <span className="font-semibold">{item.variant.color}</span>
                          </p>
                          <p className="text-sm text-gray-600">
                            Price: <span className="font-semibold text-blue-600">
                              {item.variant.price.toLocaleString('vi-VN')} VNĐ
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-4">
                        <div className="flex items-center bg-white rounded-xl shadow-md border border-gray-200">
                          <button
                            onClick={() => updateQuantity(item._id, item.product, item.variant._id, 'decrement')}
                            disabled={item.variant.quantity <= 1}
                            className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 rounded-l-xl"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-4 py-2 min-w-[3rem] text-center font-bold bg-gray-50">
                            {item.variant.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item._id, item.product, item.variant._id, 'increment')}
                            className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 transition-colors duration-200 rounded-r-xl"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        
                        {/* Remove Button */}
                        <button
                          onClick={() => removeItem(item._id)}
                          className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-xl transition-colors duration-200 border border-red-200 hover:border-red-300"
                          title="Xóa sản phẩm"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      
                      {/* Total Price */}
                      <div className="flex-shrink-0 text-right">
                        <p className="text-sm text-gray-500 mb-1">Total</p>
                        <p className="text-xl font-bold text-green-600">
                          {item.totalPrice.toLocaleString('vi-VN')} VNĐ
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden sticky top-4">
              <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <CreditCard className="w-6 h-6" />
                  Order summary
                </h2>
              </div>
              
              <div className="p-6 space-y-6">
                {/* Order Info */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 flex items-center gap-2">
                      <User className="w-4 h-4" />
                     Order code
                    </span>
                    <span className="font-mono text-gray-800">{cart._id.slice(-8)}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                     Creation date
                    </span>
                    <span className="font-medium text-gray-800">
                      {new Date(cart.updatedAt).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                </div>

                <hr className="border-gray-200" />

                {/* Price Breakdown */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Temporarily calculated</span>
                    <span className="font-medium">{cart.totalPriceInCart.toLocaleString('vi-VN')} VNĐ</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping fee</span>
                    <span className="font-medium text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Discount</span>
                    <span className="font-medium text-orange-600">-0 VNĐ</span>
                  </div>
                </div>

                <hr className="border-gray-200" />

                {/* Total */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-800">Total</span>
                    <span className="text-2xl font-bold text-green-600">
                      {cart.totalPriceInCart.toLocaleString('vi-VN')} VNĐ
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={handlePayment}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-bold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-2"
                  >
                    Processing payment
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  
                  <button
                    onClick={handleContinueShopping}
                    className="w-full bg-white text-gray-700 py-3 px-6 rounded-xl font-semibold border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200"
                  >
                    Continue shopping
                  </button>
                </div>

                {/* Security Note */}
                <div className="text-center pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
                    🔒 Safe & Secure Payment
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}