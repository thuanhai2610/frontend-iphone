// // src/lib/data.ts
// import { Product, Order, Revenue } from './types'

// export const products: Product[] = [
//   {
//     id: '1',
//     name: 'iPhone 15 Pro Max',
//     model: '15 Pro Max',
//     price: 34990000,
//     originalPrice: 36990000,
//     image: '/api/placeholder/400/400',
//     images: ['/api/placeholder/400/400', '/api/placeholder/400/401', '/api/placeholder/400/402'],
//     description: 'iPhone 15 Pro Max với chip A17 Pro, camera 48MP và màn hình Super Retina XDR 6.7 inch',
//     specifications: {
//       screen: '6.7" Super Retina XDR OLED',
//       chip: 'Apple A17 Pro',
//       camera: '48MP + 12MP + 12MP',
//       battery: '4422 mAh',
//       storage: ['128GB', '256GB', '512GB', '1TB'],
//       colors: ['Titan Tự Nhiên', 'Titan Xanh', 'Titan Trắng', 'Titan Đen']
//     },
//     stock: 50,
//     category: 'iPhone 15',
//     isNew: true,
//     discount: 5
//   },
//   {
//     id: '2',
//     name: 'iPhone 15 Pro',
//     model: '15 Pro',
//     price: 28990000,
//     originalPrice: 30990000,
//     image: '/api/placeholder/400/403',
//     images: ['/api/placeholder/400/403', '/api/placeholder/400/404', '/api/placeholder/400/405'],
//     description: 'iPhone 15 Pro với chip A17 Pro, camera 48MP và màn hình Super Retina XDR 6.1 inch',
//     specifications: {
//       screen: '6.1" Super Retina XDR OLED',
//       chip: 'Apple A17 Pro',
//       camera: '48MP + 12MP + 12MP',
//       battery: '3274 mAh',
//       storage: ['128GB', '256GB', '512GB', '1TB'],
//       colors: ['Titan Tự Nhiên', 'Titan Xanh', 'Titan Trắng', 'Titan Đen']
//     },
//     stock: 45,
//     category: 'iPhone 15',
//     isNew: true,
//     discount: 6
//   },
//   {
//     _id: '3',
//     name: 'iPhone 15',
//     model: '15',
//     price: 22990000,
//     image: '/api/placeholder/400/406',
//     images: ['/api/placeholder/400/406', '/api/placeholder/400/407', '/api/placeholder/400/408'],
//     description: 'iPhone 15 với chip A16 Bionic, camera 48MP và màn hình Super Retina XDR 6.1 inch',
//     specifications: {
//       screen: '6.1" Super Retina XDR OLED',
//       chip: 'Apple A16 Bionic',
//       camera: '48MP + 12MP',
//       battery: '3349 mAh',
//       storage: ['128GB', '256GB', '512GB'],
//       colors: ['Hồng', 'Vàng', 'Xanh', 'Xanh Lá', 'Đen']
//     },
//     stock: 60,
//     category: 'iPhone 15',
//     isNew: true
//   },
//   {
//     id: '4',
//     name: 'iPhone 14 Pro Max',
//     model: '14 Pro Max',
//     price: 27990000,
//     originalPrice: 32990000,
//     image: '/api/placeholder/400/409',
//     images: ['/api/placeholder/400/409', '/api/placeholder/400/410', '/api/placeholder/400/411'],
//     description: 'iPhone 14 Pro Max với chip A16 Bionic, camera 48MP và màn hình Always-On',
//     specifications: {
//       screen: '6.7" Super Retina XDR OLED',
//       chip: 'Apple A16 Bionic',
//       camera: '48MP + 12MP + 12MP',
//       battery: '4323 mAh',
//       storage: ['128GB', '256GB', '512GB', '1TB'],
//       colors: ['Tím', 'Vàng Đồng', 'Bạc', 'Đen']
//     },
//     stock: 35,
//     category: 'iPhone 14',
//     discount: 15
//   },
//   {
//     id: '5',
//     name: 'iPhone 14',
//     model: '14',
//     price: 19990000,
//     originalPrice: 22990000,
//     image: '/api/placeholder/400/412',
//     images: ['/api/placeholder/400/412', '/api/placeholder/400/413', '/api/placeholder/400/414'],
//     description: 'iPhone 14 với chip A15 Bionic và camera kép 12MP',
//     specifications: {
//       screen: '6.1" Super Retina XDR OLED',
//       chip: 'Apple A15 Bionic',
//       camera: '12MP + 12MP',
//       battery: '3279 mAh',
//       storage: ['128GB', '256GB', '512GB'],
//       colors: ['Tím', 'Vàng', 'Xanh', 'Đỏ', 'Đen', 'Trắng']
//     },
//     stock: 40,
//     category: 'iPhone 14',
//     discount: 13
//   },
//   {
//     id: '6',
//     name: 'iPhone 13',
//     model: '13',
//     price: 16990000,
//     originalPrice: 19990000,
//     image: '/api/placeholder/400/415',
//     images: ['/api/placeholder/400/415', '/api/placeholder/400/416', '/api/placeholder/400/417'],
//     description: 'iPhone 13 với chip A15 Bionic và camera kép 12MP nâng cấp',
//     specifications: {
//       screen: '6.1" Super Retina XDR OLED',
//       chip: 'Apple A15 Bionic',
//       camera: '12MP + 12MP',
//       battery: '3240 mAh',
//       storage: ['128GB', '256GB', '512GB'],
//       colors: ['Hồng', 'Xanh', 'Đỏ', 'Đen', 'Trắng']
//     },
//     stock: 25,
//     category: 'iPhone 13',
//     discount: 15
//   }
// ]

// export const mockOrders: Order[] = [
//   {
//     id: 'order-1',
//     items: [
//       {
//         product: products[0],
//         quantity: 1,
//         selectedColor: 'Titan Tự Nhiên',
//         selectedStorage: '256GB'
//       }
//     ],
//     total: 34990000,
//     customerInfo: {
//       name: 'Nguyễn Văn A',
//       email: 'nguyenvana@email.com',
//       phone: '0901234567',
//       address: '123 Nguyễn Trãi, Quận 1, TP.HCM'
//     },
//     status: 'delivered',
//     createdAt: new Date('2024-01-15')
//   },
//   {
//     id: 'order-2',
//     items: [
//       {
//         product: products[1],
//         quantity: 2,
//         selectedColor: 'Titan Xanh',
//         selectedStorage: '128GB'
//       }
//     ],
//     total: 57980000,
//     customerInfo: {
//       name: 'Trần Thị B',
//       email: 'tranthib@email.com',
//       phone: '0907654321',
//       address: '456 Lê Lợi, Quận 3, TP.HCM'
//     },
//     status: 'processing',
//     createdAt: new Date('2024-01-20')
//   }
// ]

// export const revenueData: Revenue[] = [
//   { date: '2024-01-01', amount: 125000000, orders: 15 },
//   { date: '2024-01-02', amount: 89000000, orders: 12 },
//   { date: '2024-01-03', amount: 156000000, orders: 18 },
//   { date: '2024-01-04', amount: 203000000, orders: 22 },
//   { date: '2024-01-05', amount: 178000000, orders: 19 },
//   { date: '2024-01-06', amount: 234000000, orders: 25 },
//   { date: '2024-01-07', amount: 189000000, orders: 21 }
// ]