interface OrderItem {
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
  _id: string;
}

interface Order {
  _id: string;
  userOrderId: string;
  items: OrderItem[];
  totalPriceInOrder: number;
  status: string;
  paymentMethod: string;
  shippingAddress: string;
  createdAt: string;
  updatedAt: string;
}

interface StatusCount {
  _id: string;
  count: number;
}

interface ApiResponse {
  order: Order[];
  total: number;
  currentPages: number;
  totalPages: number | null;
  statusCounts: StatusCount[];
 
}