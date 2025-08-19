export interface UserProfile {
  _id: string;
  email: string;
  username: string;
  fullName?: string;
  city?: string;
  district?: string;
  ward?: string;
  phone?: string;
  address?: string;
  avatarUrl?: string;
}

 export interface UpdateProfileModalProps {
  profile: UserProfile;
  onClose: () => void;
  onSuccess: () => void;
  token: string | null;
}

export interface UpdateFormData {
  username: string;
  fullName: string;
  city: string;
  district: string;
  ward: string;
  phone: string;
  address: string;
  avatar?: File;
}