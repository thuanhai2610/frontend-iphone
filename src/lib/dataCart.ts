export interface CartItemVariant {
  color: string;
  quantity: number;
  price: number;
  totalPrice: number;
  images?: string;
  _id: string;
}

export interface CartItem {
  name: string;
  product: string;
  variant: CartItemVariant;
  totalPrice: number;
  _id: string;
}

export interface Cart {
  userId: string,
  _id: string;
  userOrderId: string;
  items: CartItem[];
  totalPriceInOrder: number;
  status: string;
  paymentMethod: string;
  shippingAddress: string;
  createdAt: string;
  updatedAt: string;
  totalPriceInCart: number;
}