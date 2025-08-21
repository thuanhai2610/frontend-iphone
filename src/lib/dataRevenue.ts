interface RevenueItem {
  _id: {
    year: number
    month: number
    day: number
  }
  totalRevenue: number
  totalOrders: number
}

interface ProductItem {
  totalProductSold: number
  productId: string
  name: string
  storage: string
}

interface RevenueData {
  totalRevenueDashboard: number
  result: Array<{
    revenue: RevenueItem[]
    product: ProductItem[]
  }>
}