import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { ArrowLeft } from 'lucide-react';

export default function NurseRegister() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    first_name: '', last_name: '', email: '', phone: '',
    employee_id: '', license_no: '', qualification: '',
    ward: '', shift: '',
    password: '', password_confirmation: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/register/nurse', formData);
      alert('Registration submitted! Please wait for admin approval.');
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
            <li>1. Submit your license details</li>
            <li>2. Medical Staff Office verifies them</li>
            <li>3. You're added to your department</li>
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
              <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">Credentials & unit</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Nursing license no.</label>
                  <input type="text" name="license_no" onChange={handleChange} required className="w-full p-2 border rounded" placeholder="RN-772019" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Qualification</label>
                  <select name="qualification" onChange={handleChange} required className="w-full p-2 border rounded bg-white">
                    <option value="">Select qualification</option>
                    <option value="Registered Nurse (RN)">Registered Nurse (RN)</option>
                    <option value="Licensed Practical Nurse (LPN)">Licensed Practical Nurse (LPN)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Ward / unit</label>
                  <select name="ward" onChange={handleChange} required className="w-full p-2 border rounded bg-white">
                    <option value="">Select ward</option>
                    <option value="Ward 4B · Medical">Ward 4B · Medical</option>
                    <option value="Ward 2A · Surgical">Ward 2A · Surgical</option>
                    <option value="ICU">ICU</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Usual shift</label>
                  <select name="shift" onChange={handleChange} required className="w-full p-2 border rounded bg-white">
                    <option value="">Select shift</option>
                    <option value="Day · 07:00–19:00">Day · 07:00–19:00</option>
                    <option value="Night · 19:00–07:00">Night · 19:00–07:00</option>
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