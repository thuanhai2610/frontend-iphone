import { StorageIphone } from "@/app/admin/products/new/page"

export interface VariantDto {
  color: string
  quantity: number
  price: number
  imagesCount: number
}

export interface ProductSpecs {
  screen: string
  chip: string
  ram: string
  battery: string
  camera: string
}

export interface CreateProductDto {
  name: string
  description: string
  category: string
  specs: ProductSpecs
  varian: VariantDto[]
  storage: StorageIphone
  stock?: number
}
