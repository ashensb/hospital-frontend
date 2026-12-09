import { useState, useEffect } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import api from '../../api/axios';
import { Search, Plus, Edit, Trash2, X, Eye, EyeOff } from 'lucide-react';

export default function StaffManagement() {
  const [staffList, setStaffList] = useState([]);
  const [departments, setDepartments] = useState([]); // Departments  state 
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null); // Edit staff member state
  const [showPassword, setShowPassword] = useState(false);
  
  const [formData, setFormData] = useState({
    first_name: '', last_name: '', email: '', phone: '', role: 'doctor', staff_id: '', password: '', department_id: ''
  });

  // 1. Staff and Departments Data Load 
  const fetchStaff = async () => {
    setIsLoading(true);
    try {
      const response = await api.get('/admin/staff');
      setStaffList(response.data);
    } catch (error) {
      console.error("Error fetching staff", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchDepartments = async () => {
    try {
      const res = await api.get('/admin/departments');
      setDepartments(res.data);
    } catch (error) {
      console.error("Error fetching departments", error);
    }
  };

  useEffect(() => {
    fetchStaff();
    fetchDepartments(); // Departments data load 
  }, []);

  // 2. Form Input Handle
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Submit (Create හෝ Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingStaff) {
        await api.put(`/admin/staff/${editingStaff.id}`, formData);
      } else {
        await api.post('/admin/staff', formData);
      }
      setIsModalOpen(false);
      fetchStaff(); // Refresh the staff list after add/update
    } catch (error) {
      console.error(error);
      const errorMsg = error.response?.data?.message || 'Operation failed';
      alert(errorMsg);
    }
  };

  // 4. Delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this staff member?")) {
      try {
        await api.delete(`/admin/staff/${id}`);
        fetchStaff();
      } catch (error) {
        alert(error.response?.data?.message || 'Delete failed');
      }
    }
  };

  // 5. Edit Open
  const openEditModal = (staff) => {
    setEditingStaff(staff);
    setFormData({
      first_name: staff.first_name,
      last_name: staff.last_name,
      email: staff.email,
      phone: staff.phone,
      role: staff.role,
      staff_id: staff.staff_id,
      department_id: staff.department_id || '', // Department එක fill කරන්න
      password: ''
    });
    setShowPassword(false);
    setIsModalOpen(true);
  };

  // 6. Add Open
  const openAddModal = () => {
    setEditingStaff(null);
    setFormData({ 
      first_name: '', last_name: '', email: '', phone: '', role: 'doctor', staff_id: '', password: '', department_id: '' 
    });
    setShowPassword(false);
    setIsModalOpen(true);
  };

  // Search Filter
  const filteredStaff = staffList.filter(staff => 
    staff.first_name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    staff.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    staff.staff_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout userRole="admin">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Staff Management</h1>
          <p className="text-gray-500 mt-1">Manage doctors, nurses, and their system access.</p>
        </div>
        <button onClick={openAddModal} className="bg-[#0F4C3A] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#0b3a2c] transition-colors shadow-sm flex items-center gap-2">
          <Plus size={18} /> Add New Staff
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 flex items-center gap-3">
        <Search className="text-gray-400" size={20} />
        <input 
          type="text" 
          placeholder="Search by name or staff ID..." 
          className="flex-1 outline-none text-gray-700"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Staff Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {isLoading ? (
          <div className="p-10 text-center text-gray-500">Loading staff data...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-sm">
                  <th className="p-4 font-medium">Name</th>
                  <th className="p-4 font-medium">Role & Dept</th>
                  <th className="p-4 font-medium">Staff ID</th>
                  <th className="p-4 font-medium">Contact</th>
                  <th className="p-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {filteredStaff.map((staff) => (
                  <tr key={staff.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-medium text-gray-800 flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs ${staff.role === 'doctor' ? 'bg-blue-500' : 'bg-purple-500'}`}>
                        {staff.first_name[0]}{staff.last_name[0]}
                      </div>
                      {staff.first_name} {staff.last_name}
                    </td>
                    <td className="p-4 capitalize">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${staff.role === 'doctor' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                        {staff.role}
                      </span>
                      {/* Department */}
                      {staff.department && (
                        <p className="text-xs text-gray-500 mt-1">{staff.department.name}</p>
                      )}
                    </td>
                    <td className="p-4 text-gray-600">{staff.staff_id}</td>
                    <td className="p-4 text-gray-600">{staff.email}</td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => openEditModal(staff)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Edit size={16} />
                        </button>
                        <button onClick={() => handleDelete(staff.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredStaff.length === 0 && (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-gray-500">No staff members found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* CRUD Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-800">{editingStaff ? 'Edit Staff Member' : 'Add New Staff'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input type="text" name="first_name" value={formData.first_name} onChange={handleInputChange} required className="w-full p-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input type="text" name="last_name" value={formData.last_name} onChange={handleInputChange} required className="w-full p-2 border rounded-lg" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} required className="w-full p-2 border rounded-lg" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                  <select name="role" value={formData.role} onChange={handleInputChange} className="w-full p-2 border rounded-lg bg-white">
                    <option value="doctor">Doctor</option>
                    <option value="nurse">Nurse</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                  <select name="department_id" value={formData.department_id} onChange={handleInputChange} className="w-full p-2 border rounded-lg bg-white">
                    <option value="">Select Department</option>
                    {departments.map(dept => (
                      <option key={dept.id} value={dept.id}>{dept.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Staff ID</label>
                <input type="text" name="staff_id" value={formData.staff_id} onChange={handleInputChange} required className="w-full p-2 border rounded-lg" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input type="text" name="phone" value={formData.phone} onChange={handleInputChange} required className="w-full p-2 border rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password {editingStaff && '(Leave blank to keep current)'}</label>
                <div className="relative">
                  <input 
                    type={showPassword ? 'text' : 'password'} 
                    name="password" 
                    value={formData.password} 
                    onChange={handleInputChange} 
                    required={!editingStaff} 
                    className="w-full p-2 border rounded-lg pr-10" 
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)} 
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-2 bg-[#0F4C3A] text-white rounded-lg font-medium hover:bg-[#0b3a2c]">
                  {editingStaff ? 'Update Staff' : 'Create Staff'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}