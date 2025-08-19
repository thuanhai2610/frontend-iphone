export interface OrderItem {
  _id: string;
  product: string;
  variant: {
    color: string;
    quantity: number;
    price: number;
    images: string;
  };
  name: string;
  storage: string;
  totalPrice: number;
}

export interface Payment {
  _id: string;
  orderId: string;
  method: string;
  status: 'Completed' | 'Pending' | 'Failed';
  amount: number;
  paidAt: string | null;
  createdAt: string;
  updatedAt: string;
  paymentUrl?: string;
}

export interface OrderData {
  _id: string;
  userOrderId: string;
  items: OrderItem[];
  totalPriceInOrder: number;
  status: 'Shipped' | 'Pending' | 'Processing' | 'Delivered' | 'Cancelled';
  paymentMethod: string;
  shippingAddress: string;
  createdAt: string;
  updatedAt: string;
  payments: Payment[];
}
