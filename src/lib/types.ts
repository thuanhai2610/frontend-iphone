// @/lib/types.ts
export interface ProductSpecs {
  screen: string;
  chip: string;
  ram: string;
  battery: string;
  camera: string;
  _id: string;
}

export interface ProductVariant {
  color: string;
  quantity: number;
  price: number;
  images: string;
  _id: string;
}

export interface Product {
  _id: string;
  name: string;
  category: string;
  color?: string;
  varian: ProductVariant[];
  specs: ProductSpecs;
  storage?: string;
  price: number;
  image?: string;
  description?: string;
  createdAt: string;
  updatedAt?: string;
  stock: number;
  minPrice: number;
  maxPrice: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedStorage: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: Date;
}

export interface Revenue {
  date: string;
  amount: number;
  orders: number;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity: number, color: string, storage: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}