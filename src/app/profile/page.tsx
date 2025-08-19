'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import UpdateProfileModal from '@/components/UpdateProfile';
import { UserProfile } from '@/lib/dataProfile';

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [token, setToken] = useState<string | null>(null);
  const [showUpdateModal, setShowUpdateModal] = useState<boolean>(false);
  const router = useRouter();
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';

  const fetchProfile = async () => {
    const token = localStorage.getItem('token');
    setToken(token);
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/user/me`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch profile');
      }

      const data: UserProfile = await response.json();
      setProfile(data);
      localStorage.setItem('username', data.username);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleCloseProfile = () => {
    router.back();
  };

  const handleUpdateSuccess = () => {
    setShowUpdateModal(false);
    fetchProfile();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-100">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-100">
        <div className="text-white text-xl font-semibold bg-red-500 p-6 rounded-xl shadow-lg">
          {error}
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-100">
        <div className="text-white text-xl font-semibold bg-blue-600 p-6 rounded-xl shadow-lg">
          No profile data available
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 py-12 px-4 sm:px-6 lg:px-8 flex justify-center">
      <div className="max-w-4xl w-full">
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden transform transition-all hover:shadow-2xl">
          {/* Profile Banner */}
          <div className="h-48 bg-gradient-to-r from-blue-600 to-purple-600 relative">
            <button
              onClick={handleCloseProfile}
              className="absolute top-4 right-4 text-white hover:text-red-300 transition-colors duration-300"
              title="Close Profile"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Profile Content */}
          <div className="relative px-6 sm:px-8 pb-8">
            {/* Avatar and Basic Info */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 -mt-16 mb-8">
              <div className="relative">
                <img
                  src={profile.avatarUrl || '/default-avatar.jpg'}
                  alt="Avatar"
                  className="w-28 h-28 rounded-full border-4 border-white shadow-lg object-cover transform transition-all hover:scale-105"
                />
                <div className="absolute bottom-2 right-2 bg-purple-500 w-6 h-6 rounded-full border-3 border-white"></div>
              </div>
              <div className="text-center sm:text-left flex-1">
                <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">{profile.username}</h2>
                <p className="text-gray-600 text-lg mt-1">{profile.email}</p>
                {profile.fullName && (
                  <p className="text-gray-700 text-xl font-medium mt-2">{profile.fullName}</p>
                )}
                <button
                  onClick={() => setShowUpdateModal(true)}
                  className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-colors duration-300"
                >
                  Update Profile
                </button>
              </div>
            </div>

            {/* Profile Details Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Personal Information */}
              <div className="space-y-4 bg-blue-50 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                <h3 className="text-xl font-semibold text-blue-900 border-b border-blue-200 pb-2">
                  Personal Information
                </h3>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-blue-600 uppercase tracking-wide">Full Name</span>
                    <p className="text-gray-900 text-lg font-medium">{profile.fullName || 'Not provided'}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-blue-600 uppercase tracking-wide">Phone</span>
                    <p className="text-gray-900 text-lg font-medium">{profile.phone || 'Not provided'}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-blue-600 uppercase tracking-wide">Email</span>
                    <p className="text-gray-900 text-lg font-medium">{profile.email}</p>
                  </div>
                </div>
              </div>

              {/* Address Information */}
              <div className="space-y-4 bg-purple-50 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                <h3 className="text-xl font-semibold text-purple-900 border-b border-purple-200 pb-2">
                  Address Information
                </h3>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-purple-600 uppercase tracking-wide">City</span>
                    <p className="text-gray-900 text-lg font-medium">{profile.city || 'Not provided'}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-purple-600 uppercase tracking-wide">District</span>
                    <p className="text-gray-900 text-lg font-medium">{profile.district || 'Not provided'}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-purple-600 uppercase tracking-wide">Ward</span>
                    <p className="text-gray-900 text-lg font-medium">{profile.ward || 'Not provided'}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-purple-600 uppercase tracking-wide">Address</span>
                    <p className="text-gray-900 text-lg font-medium">{profile.address || 'Not provided'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Account Information */}
            <div className="mt-8 pt-6 border-t border-blue-200">
              <h3 className="text-xl font-semibold text-blue-900 mb-4">Account Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
                  <span className="text-sm font-medium text-blue-600 uppercase tracking-wide">Account Created</span>
                  <p className="text-gray-900 text-lg font-medium">
                    {new Date(profile.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
                  <span className="text-sm font-medium text-blue-600 uppercase tracking-wide">Last Updated</span>
                  <p className="text-gray-900 text-lg font-medium">
                    {new Date(profile.updatedAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
                  <span className="text-sm font-medium text-blue-600 uppercase tracking-wide">Total Orders</span>
                  <p className="text-blue-600 text-lg font-semibold">{profile.orders.length}</p>
                </div>
              </div>
            </div>

            {/* Orders Section */}
            {profile.orders.length > 0 && (
              <div className="mt-8 pt-6 border-t border-purple-200">
                <h3 className="text-xl font-semibold text-purple-900 mb-4">Recent Orders</h3>
                <div className="bg-purple-50 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <p className="text-gray-700 text-lg">
                    {profile.orders.slice(0, 5).join(', ')}
                    {profile.orders.length > 5 && ` and ${profile.orders.length - 5} more...`}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Update Profile Modal */}
        {showUpdateModal && (
          <UpdateProfileModal
            profile={profile}
            onClose={() => setShowUpdateModal(false)}
            onSuccess={handleUpdateSuccess}
            token={token}
          />
        )}
      </div>
    </div>
  );
}