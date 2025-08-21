export interface DashboardData {
  revenue: {
    totalRevenueDashboard: number
    result: [{
      revenue: Array<{
        _id: { year: number, month: number, day: number }
        totalRevenue: number
        totalOrders: number
      }>
      product: Array<{
        totalProductSold: number
        productId: string
        name: string
        storage: string
      }>
    }]
  }
  totalUser: number
  totalOrder: number
  totalProduct: number
}

export interface ChartData {
  date: string
  revenue: number
  orders: number
}