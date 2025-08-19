export interface UserInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  district: string;
  ward: string;
}

export interface Variant {
  _id: string;
  color: string;
  price: number;
  images: string;
  quantity: number;
}

 export interface CartItem {
  _id: string;
  product: string;
  variant: Variant;
  name: string;
  storage: string;
  totalPrice: number;
  createdAt: string;
  updatedAt: string;
}

export interface CartData {
  _id: string;
  userId: string;
  items: CartItem[];
  totalPriceInCart: number;
  createdAt: string;
  updatedAt: string;
}