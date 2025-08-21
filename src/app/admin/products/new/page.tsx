'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Plus, Trash2, Save, Loader2, Upload, X } from 'lucide-react'
import Image from "next/image"
import { CreateProductDto, ProductSpecs, VariantDto } from '@/hooks/dataCreateProduct'
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001'
const StorageOptions = [
   '128GB', '256GB', '512GB', '1TB'
] as const
export type StorageIphone = typeof StorageOptions[number]
export default function AdminNewProduct() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState<CreateProductDto>({
    name: '',
    description: '',
    category: 'iPhone',
    specs: {
      screen: '',
      chip: '',
      ram: '',
      battery: '',
      camera: ''
    },
    varian: [{
      color: '',
      quantity: 0,
      price: 0,
      imagesCount: 1
    }],
    storage: '128GB',
    stock: 0
  })
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [previewUrls, setPreviewUrls] = useState<string[]>([])

  const handleInputChange = useCallback((field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }, [])

  const handleSpecsChange = useCallback((field: keyof ProductSpecs, value: string) => {
    setFormData(prev => ({
      ...prev,
      specs: {
        ...prev.specs,
        [field]: value
      }
    }))
  }, [])

  const handleVariantChange = useCallback((index: number, field: keyof VariantDto, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      varian: prev.varian.map((variant, i) => 
        i === index 
          ? { ...variant, [field]: field === 'quantity' || field === 'price' || field === 'imagesCount' ? Number(value) : value }
          : variant
      )
    }))
  }, [])

  const addVariant = useCallback(() => {
    setFormData(prev => ({
      ...prev,
      varian: [...prev.varian, {
        color: '',
        quantity: 0,
        price: 0,
        imagesCount: 1
      }]
    }))
  }, [])

  const removeVariant = useCallback((index: number) => {
    if (formData.varian.length > 1) {
      setFormData(prev => ({
        ...prev,
        varian: prev.varian.filter((_, i) => i !== index)
      })) 
      const newFiles = [...selectedFiles]
      const newPreviews = [...previewUrls]
      newFiles.splice(index, 1)
      newPreviews.splice(index, 1)
      setSelectedFiles(newFiles)
      setPreviewUrls(newPreviews)
    }
  }, [formData.varian.length, selectedFiles, previewUrls])

  const handleFileChange = useCallback((index: number, file: File | null) => {
    const newFiles = [...selectedFiles]
    const newPreviews = [...previewUrls]
    
    if (file) {
      newFiles[index] = file
      newPreviews[index] = URL.createObjectURL(file)
    } else {
      newFiles.splice(index, 1)
      newPreviews.splice(index, 1)
    }
    
    setSelectedFiles(newFiles)
    setPreviewUrls(newPreviews)
  }, [selectedFiles, previewUrls])

  const validateForm = useCallback((): string | null => {
    if (!formData.name.trim()) return 'Tên sản phẩm là bắt buộc'
    if (!formData.description.trim()) return 'Mô tả sản phẩm là bắt buộc'
    if (!formData.category.trim()) return 'Danh mục là bắt buộc'
    const requiredSpecs = ['screen', 'chip', 'ram', 'battery', 'camera'] as const
    for (const spec of requiredSpecs) {
      if (!formData.specs[spec].trim()) {
        return `Thông số ${spec} là bắt buộc`
      }
    }
    if (formData.varian.length === 0) return 'Ít nhất một variant là bắt buộc'
    
    for (let i = 0; i < formData.varian.length; i++) {
      const variant = formData.varian[i]
      if (!variant.color.trim()) return `Màu sắc variant ${i + 1} là bắt buộc`
      if (variant.quantity <= 0) return `Số lượng variant ${i + 1} phải lớn hơn 0`
      if (variant.price <= 0) return `Giá variant ${i + 1} phải lớn hơn 0`
    }
    
    return null
  }, [formData])

  const handleSubmit = async (e: React.FormEvent) => {
    const token = localStorage.getItem('token');
    e.preventDefault()
    
    const validationError = validateForm()
    if (validationError) {
      setError(validationError)
      return
    }
    setLoading(true)
    setError(null)
    try {
      const formDataToSend = new FormData()
      const totalStock = formData.varian.reduce((sum, variant) => sum + variant.quantity, 0)
      formDataToSend.append('name', formData.name)
      formDataToSend.append('description', formData.description)
      formDataToSend.append('category', formData.category)
      formDataToSend.append('storage', formData.storage)
      formDataToSend.append('stock', totalStock.toString())
      formDataToSend.append('specs', JSON.stringify(formData.specs))
      formDataToSend.append('varian', JSON.stringify(formData.varian))
      selectedFiles.forEach((file) => {
        if (file) {
          formDataToSend.append('files', file)
        }
      })

      const response = await fetch(`${API_BASE_URL}/admin/product`, {
        method: 'POST',
        body: formDataToSend,
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Unknown error' }))
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      router.push('/admin/products')
    } catch (err) {
      console.error('Error creating product:', err)
      setError(err instanceof Error ? err.message : 'An error occurred while creating the product.')
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = useCallback((amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount)
  }, [])

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Link
              href="/admin/products"
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-white">Create new product</h1>
              <p className="text-gray-400 mt-2">Create new Iphone</p>
            </div>
          </div>
        </div>
        {error && (
          <div className="bg-red-900/20 border border-red-700 text-red-200 px-4 py-3 rounded-lg mb-6">
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
            <h2 className="text-xl font-semibold text-white mb-6">Basic information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Name product *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all duration-200"
                  placeholder="iPhone 15 Pro"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Category *
                </label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all duration-200"
                  placeholder="iPhone"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Storage *
                </label>
                <select
                  value={formData.storage}
                  onChange={(e) => handleInputChange('storage', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all duration-200"
                >
                  {StorageOptions.map(storage => (
                    <option key={storage} value={storage}>{storage}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={4}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all duration-200"
                placeholder="Detailed product description..."
              />
            </div>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
            <h2 className="text-xl font-semibold text-white mb-6">Specifications</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Display *
                </label>
                <input
                  type="text"
                  value={formData.specs.screen}
                  onChange={(e) => handleSpecsChange('screen', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all duration-200"
                  placeholder="6.7 inch Super Retina XDR"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Chip *
                </label>
                <input
                  type="text"
                  value={formData.specs.chip}
                  onChange={(e) => handleSpecsChange('chip', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all duration-200"
                  placeholder="A17 Pro"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  RAM *
                </label>
                <input
                  type="text"
                  value={formData.specs.ram}
                  onChange={(e) => handleSpecsChange('ram', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all duration-200"
                  placeholder="8GB"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Pin *
                </label>
                <input
                  type="text"
                  value={formData.specs.battery}
                  onChange={(e) => handleSpecsChange('battery', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all duration-200"
                  placeholder="4441mAh"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Camera *
                </label>
                <input
                  type="text"
                  value={formData.specs.camera}
                  onChange={(e) => handleSpecsChange('camera', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all duration-200"
                  placeholder="48MP Main, 12MP Ultra Wide, 12MP Telephoto"
                />
              </div>
            </div>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">Variant product</h2>
              <button
                type="button"
                onClick={addVariant}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Create variant
              </button>
            </div>

            <div className="space-y-6">
              {formData.varian.map((variant, index) => (
                <div key={index} className="bg-gray-700 p-4 rounded-lg border border-gray-600">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-white">Variant {index + 1}</h3>
                    {formData.varian.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeVariant(index)}
                        className="text-red-400 hover:text-red-300 transition-colors duration-200"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Color *
                      </label>
                      <input
                        type="text"
                        value={variant.color}
                        onChange={(e) => handleVariantChange(index, 'color', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all duration-200"
                        placeholder="Đen"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Total *
                      </label>
                      <input
                        type="number"
                        value={variant.quantity}
                        onChange={(e) => handleVariantChange(index, 'quantity', e.target.value)}
                        min="0"
                        className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Price (VNĐ) *
                      </label>
                      <input
                        type="number"
                        value={variant.price}
                        onChange={(e) => handleVariantChange(index, 'price', e.target.value)}
                        min="0"
                        className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Total picture
                      </label>
                      <input
                        type="number"
                        value={variant.imagesCount}
                        onChange={(e) => handleVariantChange(index, 'imagesCount', e.target.value)}
                        min="1"
                        max="4"
                        className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all duration-200"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Pricture
                    </label>
                    <div className="flex items-center space-x-4">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(index, e.target.files?.[0] || null)}
                        className="hidden"
                        id={`file-${index}`}
                      />
                      <label
                        htmlFor={`file-${index}`}
                        className="flex items-center px-4 py-2 bg-gray-600 border border-gray-500 rounded-lg cursor-pointer hover:bg-gray-500 transition-colors duration-200"
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Select picture
                      </label>
                      
                      {previewUrls[index] && (
                        <div className="relative">
                          <Image
                            src={previewUrls[index]}
                            alt={`Preview ${index}`}
                            width={64}
                            height={64}
                            className="w-16 h-16 object-cover rounded-lg border border-gray-500"
                          />
                          <button
                            type="button"
                            onClick={() => handleFileChange(index, null)}
                            className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-700 transition-colors duration-200"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                    
                    {variant.price > 0 && (
                      <p className="text-sm text-green-400 mt-2">
                        Price: {formatCurrency(variant.price)}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-gray-700 rounded-lg border border-gray-600">
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Total:</span>
                <span className="text-green-400 font-semibold">
                  {formData.varian.reduce((sum, v) => sum + v.quantity, 0)} product
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end space-x-4">
            <Link
              href="/admin/products"
              className="px-6 py-3 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors duration-200"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Creating ...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Create product
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}