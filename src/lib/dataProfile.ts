export interface UserProfile {
  _id: string;
  email: string;
  password: string;
  role: string;
  isVerified: boolean;
  avatarUrl: string;
  orders: string[];
  createdAt: string;
  updatedAt: string;
  __v: number;
  username: string;
  fullName?: string;
  city?: string;
  district?: string;
  ward?: string;
  phone?: string;
  address?: string;
}