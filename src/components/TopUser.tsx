'use client'
import { useState, useEffect } from 'react'
import {  Crown, Trophy } from 'lucide-react'
import Image from 'next/image'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001'
interface TopCustomer {
  _id: string
  email: string
  avatarUrl: string
  totalSpend: number
  orderCounts: number
}
export function TopCustomers() {
  const [customers, setCustomers] = useState<TopCustomer[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTopCustomers = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/user/top`)
        if (response.ok) {
          const data = await response.json()
          setCustomers(data)
        }
      } catch (err) {
        console.error('Error fetching top customers:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchTopCustomers()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
  <div className="grid grid-cols-1 md:grid-cols-5 gap-6 rtl">
    {customers.map((customer, index) => (
      <div
        key={customer._id}
        className={`relative bg-gradient-to-br rounded-2xl p-6 shadow-xl transform hover:scale-105 transition-all duration-300 ${
          index === 0 
            ? 'from-yellow-400 to-orange-500 ring-4 ring-yellow-300/50' 
            : index === 1
            ? 'from-gray-300 to-gray-500 ring-4 ring-gray-300/50'
            : index === 2  
            ? 'from-amber-600 to-yellow-700 ring-4 ring-amber-300/50'
            : 'from-blue-500 to-purple-600'
        }`}
      >
        <div className="absolute -top-3 -right-3">
          {index === 0 && <Crown className="w-8 h-8 text-yellow-300 drop-shadow-lg" />}
          {index === 1 && <Trophy className="w-8 h-8 text-gray-200 drop-shadow-lg" />}
          {index === 2 && <Trophy className="w-8 h-8 text-amber-300 drop-shadow-lg" />}
          {index > 2 && (
            <div className="bg-white/20 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center">
              <span className="text-white font-bold text-sm">#{index + 1}</span>
            </div>
          )}
        </div>
        <div className="flex justify-center mb-4">
          <div className="relative">
            <Image
              src={customer.avatarUrl}
              alt={customer.email}
              width={80}
              height={80}
              className="w-20 h-20 rounded-full border-4 border-white/30 shadow-lg object-cover"
            />
            <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-white ${
              index === 0 ? 'bg-yellow-400' : index === 1 ? 'bg-gray-400' : index === 2 ? 'bg-amber-600' : 'bg-blue-500'
            }`}></div>
          </div>
        </div>

        <div className="text-center text-white">
          <h3 className="font-bold text-lg mb-1 truncate" title={customer.email}>
            {customer.email.split('@')[0]}
          </h3>
          <p className="text-white/80 text-sm mb-3">{customer.email}</p>
          
          <div className="space-y-2">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2">
              <p className="text-xs text-white/70">Total spending</p>
              <p className="font-bold text-sm">{formatCurrency(customer.totalSpend)}</p>
            </div>
            
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2">
              <p className="text-xs text-white/70">Total order</p>
              <p className="font-bold text-sm">{customer.orderCounts} order</p>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
)

}