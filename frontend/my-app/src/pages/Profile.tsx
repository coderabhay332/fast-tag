import React, { useState, useRef, useEffect } from 'react';
import { profileService } from '../services/profile';
import type { ProfileData } from '../services/profile';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import Container from '../components/Container';
import { isValidVehicleNumber, normalizeVehicleNumber } from '../utils/validation';

const Profile: React.FC = () => {
  const [formData, setFormData] = useState<ProfileData>({
    phone: '',
    vehicleNumber: '',
    pancardNumber: '',
    dateOfBirth: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [uploading, setUploading] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load profile data on component mount
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await profileService.getProfile();
        if (response.data) {
          setFormData({
            phone: response.data.phone || '',
            vehicleNumber: response.data.vehicleNumber || '',
            pancardNumber: response.data.pancardNumber || '',
            dateOfBirth: response.data.dateOfBirth || '',
          });
        }
      } catch (error: any) {
        console.error('Failed to load profile:', error);
        // Don't show error message for initial load failure
      } finally {
        setLoadingProfile(false);
      }
    };

    loadProfile();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'vehicleNumber' ? normalizeVehicleNumber(value) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (formData.vehicleNumber && !isValidVehicleNumber(formData.vehicleNumber)) {
      setMessage({ type: 'error', text: 'Enter a valid vehicle number, e.g. MH12AB1234' });
      return;
    }

    setLoading(true);

    try {
      const response = await profileService.updateProfile(formData);
      setMessage({ type: 'success', text: response.message });
    } catch (error: any) {
      setMessage({ 
        type: 'error', 
        text: error.message || 'Failed to update profile' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setMessage(null);

    try {
      const response = await profileService.uploadImage(file);
      setMessage({ type: 'success', text: response.message });
      // Update the profile image display
      if (response.data?.url) {
        setProfileImage(response.data.url);
      }
    } catch (error: any) {
      setMessage({ 
        type: 'error', 
        text: error.message || 'Failed to upload image' 
      });
    } finally {
      setUploading(false);
    }
  };

  if (loadingProfile) {
    return (
      <Container>
        <div className="max-w-2xl mx-auto py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-gray-500">Loading profile...</div>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="max-w-2xl mx-auto py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Profile Settings</h1>
        
        {message && (
          <div className={`mb-6 p-4 rounded-lg ${
            message.type === 'success' 
              ? 'bg-green-100 text-green-700 border border-green-200' 
              : 'bg-red-100 text-red-700 border border-red-200'
          }`}>
            {message.text}
          </div>
        )}

        <div className="space-y-6">
          {/* Profile Image Upload */}
          <Card>
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Profile Image</h2>
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                  {profileImage ? (
                    <img 
                      src={profileImage} 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-gray-500 text-sm">No Image</span>
                  )}
                </div>
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {uploading ? 'Uploading...' : 'Upload Image'}
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Profile Information Form */}
          <Card>
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Personal Information</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <Input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="vehicleNumber" className="block text-sm font-medium text-gray-700 mb-1">
                    Vehicle Number
                  </label>
                  <Input
                    type="text"
                    id="vehicleNumber"
                    name="vehicleNumber"
                    value={formData.vehicleNumber}
                    onChange={handleInputChange}
                    placeholder="e.g. MH12AB1234"
                    className="w-full"
                    maxLength={12}
                  />
                </div>

                <div>
                  <label htmlFor="pancardNumber" className="block text-sm font-medium text-gray-700 mb-1">
                    PAN Card Number
                  </label>
                  <Input
                    type="text"
                    id="pancardNumber"
                    name="pancardNumber"
                    value={formData.pancardNumber}
                    onChange={handleInputChange}
                    placeholder="Enter your PAN card number"
                    className="w-full"
                    maxLength={10}
                  />
                </div>

                <div>
                  <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700 mb-1">
                    Date of Birth
                  </label>
                  <Input
                    type="date"
                    id="dateOfBirth"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    className="w-full"
                  />
                </div>

                <div className="pt-4">
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-green-600 hover:bg-green-700"
                  >
                    {loading ? 'Updating...' : 'Update Profile'}
                  </Button>
                </div>
              </form>
            </div>
          </Card>
        </div>
      </div>
    </Container>
  );
};

export default Profile;
