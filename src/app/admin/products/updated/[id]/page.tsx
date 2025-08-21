'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { ArrowLeft, Save, Loader2, Plus, Trash2, Upload } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001'

export default function UpdateProduct() {
  const router = useRouter()
  const params = useParams()
  const productId = params.id as string
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    storage: ''
  })
  
  const [variants, setVariants] = useState<Variant[]>([])
  const [specs, setSpecs] = useState<Specs>({
    screen: '',
    chip: '',
    ram: '',
    storage: '',
    camera: '',
    battery: '',
    os: ''
  })
  const loadProduct = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/product/des/${productId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      
      if (!response.ok) throw new Error('Failed to load product')
      
      const data: Product = await response.json()
      setProduct(data)
      setFormData({
        name: data.name,
        description: data.description,
        category: data.category,
        storage: data.storage
      })
      
      setVariants(data.varian)
      setSpecs(data.specs)
      
    } catch (err) {
      setError('Unable to load product data')
    } finally {
      setLoading(false)
    }
  }
  const handleUpdate = async () => {
    setUpdating(true)
    setError('')
    
    try {
      const updateDto: UpdateProductDto = {
        ...formData,
        varian: JSON.stringify(variants),
        specs: JSON.stringify(specs)
      }

      const response = await fetch(`${API_BASE_URL}/admin/product/${productId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ dto: updateDto })
      })

      if (!response.ok) throw new Error('Failed to update product')
      
      alert('Product update successful!')
      router.push('/admin/products')
      
    } catch (err) {
      setError('Unable to update product')
    } finally {
      setUpdating(false)
    }
  }

  // Variant handlers
  const addVariant = () => {
    setVariants([...variants, { color: '', price: 0, quantity: 0, imagesCount: 1 }])
  }

  const updateVariant = (index: number, field: keyof Variant, value: any) => {
    const newVariants = [...variants]
    newVariants[index] = { ...newVariants[index], [field]: value }
    setVariants(newVariants)
  }

  const removeVariant = (index: number) => {
    setVariants(variants.filter((_, i) => i !== index))
  }

  useEffect(() => {
    if (productId) loadProduct()
  }, [productId])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-blue-400 mx-auto mb-4" />
          <p className="text-gray-300">Loading products...</p>
        </div>
      </div>
    )
  }

  if (error && !product) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error}</p>
          <Link href="/admin/products" className="text-blue-400 hover:underline">
            Back to product list
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Link
              href="/admin/products"
              className="p-2 text-gray-400 hover:text-white bg-gray-800 rounded-lg hover:bg-gray-700 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-white">Product Editing</h1>
              <p className="text-gray-400">Update product information</p>
            </div>
          </div>
          
          <button
            onClick={handleUpdate}
            disabled={updating}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center gap-2 disabled:opacity-50"
          >
            {updating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            {updating ? 'Updating...' : 'Save changes'}
          </button>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-100 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <div className="space-y-8">
          {/* Basic Info */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4">Basic Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Product name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select category</option>
                  <option value="Iphone 16 series">Iphone 16 series</option>
                  <option value="Iphone 15 series">Iphone 15 series</option>
                  <option value="Iphone 14 series">Iphone 14 series</option>
                  <option value="Iphone 13 series">Iphone 13 series</option>
                  <option value="Iphone 12 series">Iphone 12 series</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Storage</label>
                <input
                  type="text"
                  value={formData.storage}
                  onChange={(e) => setFormData({...formData, storage: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Variants */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white">Variant</h2>
              <button
                onClick={addVariant}
                className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all"
              >
                <Plus className="w-4 h-4 mr-2" />
                 Add Variant
              </button>
            </div>
            
            <div className="space-y-4">
              {variants.map((variant, index) => (
                <div key={index} className="bg-gray-700 rounded-lg p-4 border border-gray-600">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-white">Variant {index + 1}</h3>
                    <button
                      onClick={() => removeVariant(index)}
                      className="p-1 text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-sm text-gray-300 mb-1">Color</label>
                      <input
                        type="text"
                        value={variant.color}
                        onChange={(e) => updateVariant(index, 'color', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded text-white focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm text-gray-300 mb-1">Price (VND)</label>
                      <input
                        type="number"
                        value={variant.price}
                        onChange={(e) => updateVariant(index, 'price', Number(e.target.value))}
                        className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded text-white focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm text-gray-300 mb-1">Quantity</label>
                      <input
                        type="number"
                        value={variant.quantity}
                        onChange={(e) => updateVariant(index, 'quantity', Number(e.target.value))}
                        className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded text-white focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  
                  {variant.images && (
                    <div className="mt-3">
                      <label className="block text-sm text-gray-300 mb-1">Current photo</label>
                      <Image
                        src={variant.images}
                        alt={variant.color}
                        width={80}
                        height={80}
                        className="w-20 h-20 object-cover rounded-lg border border-gray-600"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Specs */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4">Spectifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Screen</label>
                <input
                  type="text"
                  value={specs.screen}
                  onChange={(e) => setSpecs({...specs, screen: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Chip</label>
                <input
                  type="text"
                  value={specs.chip}
                  onChange={(e) => setSpecs({...specs, chip: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">RAM</label>
                <input
                  type="text"
                  value={specs.ram}
                  onChange={(e) => setSpecs({...specs, ram: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Camera</label>
                <input
                  type="text"
                  value={specs.camera}
                  onChange={(e) => setSpecs({...specs, camera: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Pin</label>
                <input
                  type="text"
                  value={specs.battery}
                  onChange={(e) => setSpecs({...specs, battery: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}