// Types
interface Variant {
  _id?: string
  color: string
  price: number
  quantity: number
  images?: string
  imagesCount?: number
}

interface Specs {
  screen: string
  chip: string
  ram: string
  storage: string
  camera: string
  battery: string
  os: string
}

interface Product {
  _id: string
  name: string
  description: string
  category: string
  storage: string
  stock: number
  minPrice: number
  maxPrice: number
  varian: Variant[]
  specs: Specs
}

interface UpdateProductDto {
  name?: string
  description?: string
  category?: string
  storage?: string
  varian?: string | Variant[]
  specs?: string | Specs
}
