import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import api from '../../api/axios';
import { User, Lock, Save, ShieldCheck } from 'lucide-react';

export default function Settings() {
  // Get current user from localStorage 
  const currentUser = JSON.parse(localStorage.getItem('user')) || {};

  const [activeTab, setActiveTab] = useState('profile');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Profile Form State
  const [profileData, setProfileData] = useState({
    first_name: currentUser.first_name || '',
    last_name: currentUser.last_name || '',
    email: currentUser.email || '',
    phone: currentUser.phone || ''
  });

  // Password Form State
  const [passwordData, setPasswordData] = useState({
    current_password: '',
    new_password: '',
    new_password_confirmation: ''
  });

  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  // Profile Save 
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });
    try {
      const response = await api.put('/profile', profileData);
      localStorage.setItem('user', JSON.stringify(response.data.user)); // LocalStorage එක update කරන්න
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to update profile' });
    } finally {
      setIsLoading(false);
    }
  };

  // Password Save 
  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });
    
    // Frontend validation
    if (passwordData.new_password !== passwordData.new_password_confirmation) {
      setMessage({ type: 'error', text: 'New passwords do not match' });
      setIsLoading(false);
      return;
    }

    try {
      await api.put('/password', passwordData);
      setMessage({ type: 'success', text: 'Password updated successfully!' });
      setPasswordData({ current_password: '', new_password: '', new_password_confirmation: '' }); // Form එක clear කරන්න
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to update password' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout userRole="admin">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Settings</h1>
        <p className="text-gray-500 mt-1">Manage your account settings and preferences.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden max-w-4xl">
        {/* Tabs */}
        <div className="flex border-b border-gray-100">
          <button 
            onClick={() => { setActiveTab('profile'); setMessage({type:'', text:''}); }}
            className={`flex items-center gap-2 px-6 py-4 font-medium text-sm transition-colors ${activeTab === 'profile' ? 'text-[#0F4C3A] border-b-2 border-[#0F4C3A] bg-gray-50' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <User size={18} /> Profile Details
          </button>
          <button 
            onClick={() => { setActiveTab('security'); setMessage({type:'', text:''}); }}
            className={`flex items-center gap-2 px-6 py-4 font-medium text-sm transition-colors ${activeTab === 'security' ? 'text-[#0F4C3A] border-b-2 border-[#0F4C3A] bg-gray-50' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <Lock size={18} /> Security
          </button>
        </div>

        <div className="p-8">
          {/* Success/Error Message */}
          {message.text && (
            <div className={`p-4 rounded-lg mb-6 text-sm font-medium ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
              {message.text}
            </div>
          )}

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <form onSubmit={handleUpdateProfile} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  <input type="text" name="first_name" value={profileData.first_name} onChange={handleProfileChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F4C3A] focus:border-transparent outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  <input type="text" name="last_name" value={profileData.last_name} onChange={handleProfileChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F4C3A] focus:border-transparent outline-none" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input type="email" name="email" value={profileData.email} onChange={handleProfileChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F4C3A] focus:border-transparent outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input type="text" name="phone" value={profileData.phone} onChange={handleProfileChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F4C3A] focus:border-transparent outline-none" />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button type="submit" disabled={isLoading} className="bg-[#0F4C3A] text-white px-6 py-2.5 rounded-lg font-medium hover:bg-[#0b3a2c] transition-colors flex items-center gap-2 disabled:opacity-70">
                  <Save size={18} /> {isLoading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <form onSubmit={handleUpdatePassword} className="space-y-6 max-w-md">
              <div className="flex items-center gap-3 mb-6 p-4 bg-blue-50 text-blue-700 rounded-lg border border-blue-100">
                <ShieldCheck size={24} />
                <p className="text-sm">Ensure your account is using a long, random password to stay secure.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                <input type="password" name="current_password" value={passwordData.current_password} onChange={handlePasswordChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F4C3A] focus:border-transparent outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                <input type="password" name="new_password" value={passwordData.new_password} onChange={handlePasswordChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F4C3A] focus:border-transparent outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
                <input type="password" name="new_password_confirmation" value={passwordData.new_password_confirmation} onChange={handlePasswordChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F4C3A] focus:border-transparent outline-none" />
              </div>

              <div className="pt-4">
                <button type="submit" disabled={isLoading} className="bg-[#0F4C3A] text-white px-6 py-2.5 rounded-lg font-medium hover:bg-[#0b3a2c] transition-colors flex items-center gap-2 disabled:opacity-70">
                  <Lock size={18} /> {isLoading ? 'Updating...' : 'Update Password'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}