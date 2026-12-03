import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { ArrowLeft } from 'lucide-react';

export default function AdminRegister() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    first_name: '', last_name: '', email: '', phone: '',
    employee_id: '', invite_code: '', department: '',
    access_level: '',
    password: '', password_confirmation: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/register/admin', formData);
      alert('Registration submitted! Please wait for IT confirmation.');
      navigate('/');
    } catch (error) {
      alert(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="flex h-screen w-full font-sans">
      <div className="w-1/3 bg-[#0F4C3A] text-white p-10 flex flex-col justify-between">
        <div>
          <Link to="/" className="inline-flex items-center gap-2 mb-12 hover:underline">
            <ArrowLeft size={18} /> Back to sign in
          </Link>
          <h2 className="text-4xl font-bold leading-tight mb-6">Access is verified, then granted.</h2>
          <ul className="space-y-3 text-gray-300 mt-8">
            <li>1. Enter your IT invite code</li>
            <li>2. IT confirms your permissions</li>
            <li>3. Sign in to the admin console</li>
          </ul>
        </div>
        <div className="text-sm text-gray-400">
          <p>St. Mary's General Hospital · Emergency line 911</p>
        </div>
      </div>

      <div className="w-2/3 bg-[#F8F9FA] flex items-center justify-center p-8 overflow-y-auto">
        <div className="w-full max-w-2xl">
          <h2 className="text-3xl font-bold mb-2 text-[#1F2937]">Request staff access</h2>
          <p className="text-[#6B7280] mb-8">Staff accounts are verified before they can open patient records.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">About you</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">First name</label>
                  <input type="text" name="first_name" onChange={handleChange} required className="w-full p-2 border rounded" placeholder="Maria" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Last name</label>
                  <input type="text" name="last_name" onChange={handleChange} required className="w-full p-2 border rounded" placeholder="Okafor" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1">Work email</label>
                  <input type="email" name="email" onChange={handleChange} required className="w-full p-2 border rounded" placeholder="maria.okafor@stmarys.org" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Phone</label>
                  <input type="tel" name="phone" onChange={handleChange} required className="w-full p-2 border rounded" placeholder="(555) 302-8840" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Employee ID</label>
                  <input type="text" name="employee_id" onChange={handleChange} required className="w-full p-2 border rounded" placeholder="1988-04-12" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">Admin access</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1">Invite code</label>
                  <input type="text" name="invite_code" onChange={handleChange} required className="w-full p-2 border rounded" placeholder="ADM-7Q4K-22XP" />
                  <p className="text-xs text-gray-500 mt-1">Issued by IT. Admin accounts can't be created without one.</p>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Department</label>
                  <select name="department" onChange={handleChange} required className="w-full p-2 border rounded bg-white">
                    <option value="">Select department</option>
                    <option value="Billing">Billing</option>
                    <option value="Front Desk">Front Desk</option>
                    <option value="IT">IT</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Access level</label>
                  <select name="access_level" onChange={handleChange} required className="w-full p-2 border rounded bg-white">
                    <option value="">Select level</option>
                    <option value="Department admin">Department admin</option>
                    <option value="Super admin">Super admin</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">Password</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Password</label>
                  <input type="password" name="password" onChange={handleChange} required className="w-full p-2 border rounded" placeholder="••••••••••" />
                  <p className="text-xs text-gray-500 mt-1">At least 12 characters.</p>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Confirm password</label>
                  <input type="password" name="password_confirmation" onChange={handleChange} required className="w-full p-2 border rounded" placeholder="••••••••••" />
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <input type="checkbox" required className="w-4 h-4" />
                <label className="text-sm text-gray-600">I agree to the Acceptable Use Policy and understand all record access is audited.</label>
              </div>
              <button type="submit" className="w-full bg-[#0F4C3A] hover:bg-[#0b3a2c] text-white font-semibold py-3 rounded-lg">
                Submit for verification
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}