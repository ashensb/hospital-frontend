import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { ArrowLeft, HeartPulse } from 'lucide-react';

export default function PatientRegister() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    first_name: '', last_name: '', email: '', phone: '',
    date_of_birth: '', insurance_provider: '', member_id: '',
    emergency_contact: '', emergency_phone: '',
    password: '', password_confirmation: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/register/patient', formData);
      alert('Registration successful! Please sign in.');
      navigate('/');
    } catch (error) {
      alert(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="flex h-screen w-full font-sans">
      {/* Left Side */}
      <div className="w-1/3 bg-[#0F4C3A] text-white p-10 flex flex-col justify-between">
        <div>
          <Link to="/" className="inline-flex items-center gap-2 mb-12 hover:underline">
            <ArrowLeft size={18} /> Back to sign in
          </Link>
          <h2 className="text-4xl font-bold leading-tight mb-6">Your care, in one place.</h2>
          <ul className="space-y-3 text-gray-300 mt-8">
            <li>1. Create your account</li>
            <li>2. We match you to your hospital record</li>
            <li>3. Book visits and see results</li>
          </ul>
        </div>
        <div className="text-sm text-gray-400">
          <p>St. Mary's General Hospital · Emergency line 911</p>
        </div>
      </div>

      {/* Right Side */}
      <div className="w-2/3 bg-[#F8F9FA] flex items-center justify-center p-8 overflow-y-auto">
        <div className="w-full max-w-2xl">
          <h2 className="text-3xl font-bold mb-2 text-[#1F2937]">Create your patient account</h2>
          <p className="text-[#6B7280] mb-8">Takes about two minutes. Have your insurance card nearby.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Section 1: About You */}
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
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input type="email" name="email" onChange={handleChange} required className="w-full p-2 border rounded" placeholder="maria.okafor@gmail.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Phone</label>
                  <input type="tel" name="phone" onChange={handleChange} required className="w-full p-2 border rounded" placeholder="(555) 302-8840" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Date of birth</label>
                  <input type="date" name="date_of_birth" onChange={handleChange} className="w-full p-2 border rounded" />
                </div>
              </div>
            </div>

            {/* Section 2: Insurance & Emergency Contact */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">Insurance & emergency contact</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Insurance provider</label>
                  <select name="insurance_provider" onChange={handleChange} className="w-full p-2 border rounded bg-white">
                    <option value="">Select provider</option>
                    <option value="Blue Cross">Blue Cross</option>
                    <option value="Aetna">Aetna</option>
                    <option value="Cigna">Cigna</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Member ID</label>
                  <input type="text" name="member_id" onChange={handleChange} className="w-full p-2 border rounded" placeholder="XKB 448-201-77" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Emergency contact</label>
                  <input type="text" name="emergency_contact" onChange={handleChange} className="w-full p-2 border rounded" placeholder="Daniel Okafor" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Contact phone</label>
                  <input type="tel" name="emergency_phone" onChange={handleChange} className="w-full p-2 border rounded" placeholder="(555) 302-8841" />
                </div>
              </div>
            </div>

            {/* Section 3: Password */}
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

            {/* Terms & Submit */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <input type="checkbox" required className="w-4 h-4" />
                <label className="text-sm text-gray-600">I agree to the Terms of Service and the Notice of Privacy Practices.</label>
              </div>
              <button type="submit" className="w-full bg-[#0F4C3A] hover:bg-[#0b3a2c] text-white font-semibold py-3 rounded-lg">
                Create account
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}