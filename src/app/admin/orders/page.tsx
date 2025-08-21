'use client';

import { useEffect, useState} from 'react';
import axios from 'axios';
import { format } from 'date-fns';
import { motion } from 'framer-motion';


const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [statusCounts, setStatusCounts] = useState<StatusCount[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit] = useState(7); 
  const [totalPages, setTotalPages] = useState(1);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://iphone-new-production.up.railway.app";

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('No authentication token found');
          setLoading(false);
          return;
        }

        const response = await axios.get<ApiResponse>(`${API_BASE_URL}/admin/order`, {
          params: { page, limit },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const fetchedOrders = Array.isArray(response.data.order) ? response.data.order : [];
        setOrders(fetchedOrders);
        setStatusCounts(response.data.statusCounts || []);
        setTotalPages(response.data.totalPages || Math.ceil(response.data.total / limit));
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch orders');
        setLoading(false);
      }
    };

    fetchOrders();
  }, [page, limit]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };
const handleUpdateOrders = async () => {
  const token = localStorage.getItem('token');
  if (!token) {
    alert("Bạn chưa đăng nhập");
    return;
  }
  try {
    const response = await fetch(`${API_BASE_URL}/admin/updateOrder`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Failed to update orders");
    }
    alert(`Successfully updated ${data.updatedCount} orders`);
    setOrders((prev) =>
      prev?.map((order) =>
        order.status === 'Shipped' ? { ...order, status: 'Delivered' } : order
      ) || []
    );
  } catch (err: any) {
    alert(err.message || "An error occurred");
  }
  useEffect
};
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-gray-900 to-indigo-900">
        <motion.div
          className="rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-400"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1 }}
        ></motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-gray-900 to-indigo-900 text-red-400">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {error}
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white p-8">
      <div className="flex justify-between items-center">
  <h1 className="text-3xl font-bold text-white tracking-tight">Your Orders</h1>
  <div className="flex space-x-4">
    <button
      onClick={handleUpdateOrders}
      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
    >
      Mark All Shipped as Delivered
    </button>

    <button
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
</div>

      <motion.h1
        className="text-5xl font-extrabold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        Admin Orders Dashboard
      </motion.h1>
      <motion.div
        className="mb-8 grid grid-cols-3 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {statusCounts.map((status) => (
          <div
            key={status._id}
            className={`p-4 rounded-lg shadow-lg text-center ${
              status._id === 'Pending'
                ? 'bg-yellow-500/20'
                : status._id === 'Shipped'
                ? 'bg-blue-500/20'
                : 'bg-green-500/20'
            }`}
          >
            <h3 className="text-lg font-semibold">{status._id}</h3>
            <p className="text-2xl font-bold">{status.count}</p>
          </div>
        ))}
      </motion.div>

      <div className="overflow-x-auto shadow-2xl rounded-xl bg-gray-800/70 backdrop-blur-lg">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-left uppercase tracking-wider">
              <th className="py-4 px-6 rounded-tl-xl">Order ID</th>
              <th className="py-4 px-6">Product</th>
              <th className="py-4 px-6">Total Price</th>
              <th className="py-4 px-6 text-center">Pending</th>
              <th className="py-4 px-6 text-center">Shipped</th>
              <th className="py-4 px-6 text-center">Delivered</th>
              <th className="py-4 px-6">Payment</th>
              <th className="py-4 px-6">Address</th>
              <th className="py-4 px-6 rounded-tr-xl">Created At</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-6 text-center text-gray-400">
                  No orders found
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <motion.tr
                  key={order._id}
                  className="border-b border-gray-700/50 hover:bg-gray-700/70 transition-colors duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <td className="py-4 px-6">{order._id}</td>
                  <td className="py-4 px-6">
                    {order.items.map((item) => (
                      <div key={item._id} className="flex items-center space-x-4">
                        <img
                          src={item.variant.images}
                          alt={item.name}
                          className="w-14 h-14 object-cover rounded-lg shadow-md hover:scale-105 transition-transform duration-200"
                        />
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-xs text-gray-400">
                            {item.storage} | {item.variant.color} | x{item.variant.quantity}
                          </p>
                        </div>
                      </div>
                    ))}
                  </td>
                  <td className="py-4 px-6">
                    {order.totalPriceInOrder.toLocaleString('vi-VN', {
                      style: 'currency',
                      currency: 'VND',
                    })}
                  </td>
                  <td className="py-4 px-6 text-center">
                    {order.status === 'Pending' ? (
                      <motion.span
                        className="px-3 py-1 rounded-full bg-yellow-500/30 text-yellow-400 text-sm"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        ✓
                      </motion.span>
                    ) : (
                      <span className="text-gray-500">-</span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-center">
                    {order.status === 'Shipped' ? (
                      <motion.span
                        className="px-3 py-1 rounded-full bg-blue-500/30 text-blue-400 text-sm"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{duration: 0.3 }}
                      >
                        ✓
                      </motion.span>
                    ) : (
                      <span className="text-gray-500">-</span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-center">
                    {order.status === 'Delivered' ? (
                      <motion.span
                        className="px-3 py-1 rounded-full bg-green-500/30 text-green-400 text-sm"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        ✓
                      </motion.span>
                    ) : (
                      <span className="text-gray-500">-</span>
                    )}
                  </td>
                  <td className="py-4 px-6">{order.paymentMethod}</td>
                  <td className="py-4 px-6">{order.shippingAddress}</td>
                  <td className="py-4 px-6">
                    {format(new Date(order.createdAt), 'dd/MM/yyyy HH:mm')}
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="flex justify-center mt-8 space-x-4">
        <motion.button
          className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg disabled:opacity-50 shadow-lg"
          disabled={page === 1}
          onClick={() => handlePageChange(page - 1)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Previous
        </motion.button>
        <span className="text-lg font-semibold bg-gray-800/50 px-4 py-2 rounded-lg">
          Page {page} of {totalPages}
        </span>
        <motion.button
          className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg disabled:opacity-50 shadow-lg"
          disabled={page === totalPages}
          onClick={() => handlePageChange(page + 1)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Next
        </motion.button>
      </div>
    </div>
  );
};

export default Orders;