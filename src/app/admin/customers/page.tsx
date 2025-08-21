'use client'

import { useState, useEffect } from 'react'
import { Users, Mail, Phone, MapPin, Calendar, Trash2, Search, RefreshCw } from 'lucide-react'
import CustomerTable from '@/components/CustomerTable'
import CustomerCard from '@/components/CustomerCard'
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';

const customerAPI = {
  getAll: async (): Promise<Customer[]> => {
    const response = await fetch(`${API_BASE_URL}/admin/customers`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json'
      }
    })
    if (!response.ok) throw new Error('Failed to fetch customers')
    return response.json()
  },

  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/admin/user/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json'
      }
    })
    if (!response.ok) throw new Error('Failed to delete customer')
  }
}


export default function CustomerManagement() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table')

  const loadCustomers = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await customerAPI.getAll()
      setCustomers(data)
    } catch (err) {
      setError('Unable to load customer list')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this customer?')) return
    
    try {
      await customerAPI.delete(id)
      setCustomers(prev => prev.filter(customer => customer._id !== id))
    } catch (err) {
      setError('Cannot delete customer')
    }
  }

const filteredCustomers = customers.filter(customer =>
  (customer.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
   customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) || 
   customer.phone?.includes(searchTerm))
);


  useEffect(() => {
    loadCustomers()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-white">Manage Customer</h1>
            <p className="text-slate-300">Total {customers.length} customer</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={loadCustomers}
              disabled={loading}
              className="flex items-center px-4 py-2 bg-blue-500/20 text-blue-300 rounded-lg hover:bg-blue-500/30 transition-all"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Reload
            </button>
            
            <div className="flex bg-white/10 rounded-lg p-1">
              <button
                onClick={() => setViewMode('table')}
                className={`px-3 py-1 rounded text-sm transition-all ${
                  viewMode === 'table' 
                    ? 'bg-white/20 text-white' 
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Table
              </button>
              <button
                onClick={() => setViewMode('cards')}
                className={`px-3 py-1 rounded text-sm transition-all ${
                  viewMode === 'cards' 
                    ? 'bg-white/20 text-white' 
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Card
              </button>
            </div>
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search name customer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-100 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}
        {loading ? (
          <div className="text-center py-12">
            <RefreshCw className="h-8 w-8 text-slate-400 mx-auto mb-4 animate-spin" />
            <p className="text-slate-400">Loading...</p>
          </div>
        ) : viewMode === 'table' ? (
          <CustomerTable customers={filteredCustomers} onDelete={handleDelete} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCustomers.map(customer => (
              <CustomerCard 
                key={customer._id} 
                customer={customer} 
                onDelete={handleDelete} 
              />
            ))}
          </div>
        )}

        {filteredCustomers.length === 0 && !loading && (
          <div className="text-center py-12">
            <Users className="h-16 w-16 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-400 text-lg">
              {searchTerm ? 'No customers found' : 'No customers yet'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}