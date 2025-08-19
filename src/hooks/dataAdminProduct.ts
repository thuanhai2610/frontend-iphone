
interface ProductVariant {
  _id: string
  color: string
  quantity: number
  price: number
  images: string
}

interface ProductSpecs {
  _id: string
  screen: string
  chip: string
  ram: string
  battery: string
  camera: string
}

interface Product {
  _id: string
  name: string
  description: string
  varian: ProductVariant[]
  storage: string
  category: string
  specs: ProductSpecs
  stock: number
  createdAt: string
  updatedAt: string
  minPrice: number
  maxPrice: number
}

export interface ApiResponse {
  products?: Product[]
  data?: Product[]
  totalPages?: number
  currentPage?: number
  totalProducts?: number
}
