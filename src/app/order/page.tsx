/* eslint-disable */
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

interface OrderItemVariant {
  color: string;
  quantity: number;
  price: number;
  images?: string; 

  totalPrice: number;
  _id: string;
}

interface OrderItem {
  name: string;
  product: string;
  variant: OrderItemVariant;
  totalPrice: number;
  _id: string;
}

interface Order {
  _id: string;
  userOrderId: string;
  items: OrderItem[];
  totalPriceInOrder: number;
  status: string;
  paymentMethod: string;
  shippingAddress: string;
  createdAt: string;
  updatedAt: string;
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isOrdersVisible, setIsOrdersVisible] = useState<boolean>(true);
  const [collapsedOrders, setCollapsedOrders] = useState<string[]>([]);
  const [_token, setToken] = useState<string | null>(null);

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';

  useEffect(() => {
    const fetchOrders = async () => {
    const token = localStorage.getItem('token');
    setToken(token);
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE_URL}/order`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch orders');
        }

        const data = await response.json();
        console.log(data)
        const normalizedOrders = Array.isArray(data) ? data : [data];
        setOrders(normalizedOrders);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleCloseOrders = () => {
    setIsOrdersVisible(false);
  };

  const toggleOrderCollapse = (orderId: string) => {
    setCollapsedOrders((prev) =>
      prev.includes(orderId)
        ? prev.filter((id) => id !== orderId)
        : [...prev, orderId]
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="text-red-600 text-xl font-medium bg-red-100 p-6 rounded-xl shadow-lg">
          {error}
        </div>
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="text-gray-600 text-xl font-medium bg-gray-100 p-6 rounded-xl shadow-lg">
          No orders found
        </div>
      </div>
    );
  }

  if (!isOrdersVisible) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="text-gray-600 text-xl font-medium bg-gray-100 p-6 rounded-xl shadow-lg">
          Orders closed
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl w-full space-y-8">
        <div className="bg-white shadow-2xl rounded-3xl overflow-hidden relative">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-5 flex justify-between items-center">
            <h1 className="text-3xl font-bold text-white tracking-tight">Your Orders</h1>
            <button
              onClick={handleCloseOrders}
              className="text-white hover:text-red-300 transition-colors"
              title="Close Orders"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <div className="p-6 sm:p-10">
            {orders.map((order) => (
              <div
                key={order._id}
                className="mb-8 border-b border-gray-200 pb-8 last:border-b-0"
              >
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                      <h2 className="text-xl font-semibold text-gray-900">
                        Order ID: {order._id.slice(0, 8)}...
                      </h2>
                      <button
                        onClick={() => toggleOrderCollapse(order._id)}
                        className="text-gray-500 hover:text-blue-600 transition-colors"
                        title={collapsedOrders.includes(order._id) ? 'Show Details' : 'Hide Details'}
                      >
                        <svg
                          className={`w-5 h-5 transform ${collapsedOrders.includes(order._id) ? '' : 'rotate-180'}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>
                    </div>
                    <span
                      className={`px-4 py-1 rounded-full text-sm font-medium ${
                        order.status === 'Pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-green-100 text-green-800'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  {!collapsedOrders.includes(order._id) && (
                    <div className="space-y-6">
                      <div className="space-y-4">
                        {order.items.map((item) => (
                          <div
                            key={item._id}
                            className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-4 bg-gray-50 rounded-lg px-4"
                          >
                            <div className="flex items-center space-x-4">
                               <div className="flex-shrink-0">
                                                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-200 rounded-lg overflow-hidden">
                                                      {item.variant.images ? (
                                                        <Image
                                                          src={item.variant.images}
                                                          alt={`${item.name} - ${item.variant.color}`}
                                                          width={80}
                                                          height={80}
                                                          className="w-full h-full object-cover"
                                                          onError={(e) => {
                                                            // Fallback if image fails to load
                                                            e.currentTarget.src = '/images/placeholder-product.jpg';
                                                          }}
                                                        />
                                                      ) : (
                                                        <div className="w-full h-full flex items-center justify-center bg-gray-300">
                                                          <svg 
                                                            className="w-8 h-8 text-gray-500" 
                                                            fill="none" 
                                                            stroke="currentColor" 
                                                            viewBox="0 0 24 24"
                                                          >
                                                            <path 
                                                              strokeLinecap="round" 
                                                              strokeLinejoin="round" 
                                                              strokeWidth={2} 
                                                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" 
                                                            />
                                                          </svg>
                                                        </div>
                                                      )}
                                                    </div>
                                                  </div>
                              
                              <div>
                                <h3 className="text-lg font-semibold text-gray-900">
                                  {item.name || `Product ID: ${item.product.slice(0, 8)}...`}
                                </h3>
                                <p className="text-sm text-gray-600">Color: {item.variant.color}</p>
                                <p className="text-sm text-gray-600">
                                  Quantity: {item.variant.quantity}
                                </p>
                                <p className="text-sm text-gray-600">
                                  Price: {item.variant.price.toLocaleString('en-US')} VND
                                </p>
                              </div>
                            </div>
                            <div className="mt-4 sm:mt-0">
                              <p className="text-lg font-medium text-gray-900">
                                Total: {item.totalPrice.toLocaleString('en-US')} VND
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div>
                            <span className="text-sm font-medium text-gray-500">
                              User Order ID
                            </span>
                            <p className="text-gray-900">{order.userOrderId.slice(0, 8)}...</p>
                          </div>
                          <div>
                            <span className="text-sm font-medium text-gray-500">
                              Shipping Address
                            </span>
                            <p className="text-gray-900">{order.shippingAddress}</p>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <span className="text-sm font-medium text-gray-500">
                              Payment Method
                            </span>
                            <p className="text-gray-900">{order.paymentMethod}</p>
                          </div>
                          <div>
                            <span className="text-sm font-medium text-gray-500">
                              Order Created
                            </span>
                            <p className="text-gray-900">
                              {new Date(order.createdAt).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                              })}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <div>
                          <span className="text-lg font-medium text-gray-500">
                            Total Order Amount
                          </span>
                          <p className="text-2xl font-bold text-gray-900">
                            {order.totalPriceInOrder.toLocaleString('en-US')} VND
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}