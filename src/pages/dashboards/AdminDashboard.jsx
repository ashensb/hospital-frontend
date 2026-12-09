import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/DashboardLayout';
import api from '../../api/axios';
import { Users, Activity, DollarSign, Calendar, ArrowUpRight, ArrowDownRight, MoreHorizontal, CheckCircle, XCircle, Building2 } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [pendingStaff, setPendingStaff] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch dashboard data from the backend
  const fetchDashboardData = async () => {
    try {
      const response = await api.get('/admin/dashboard-stats');
      setStats(response.data.stats);
      setPendingStaff(response.data.pending_staff);
    } catch (error) {
      console.error("Error fetching dashboard data", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (isLoading || !stats) {
    return (
      <DashboardLayout userRole="admin">
        <div className="flex items-center justify-center h-[60vh] text-gray-500">
          Loading dashboard data...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout userRole="admin">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Admin Overview</h1>
          <p className="text-gray-500 mt-1">Welcome back. Here's what's happening at St. Mary's today.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors shadow-sm">
            Download Report
          </button>
          <Link to="/admin-dashboard/staff" className="bg-[#0F4C3A] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#0b3a2c] transition-colors shadow-sm">
            + New Staff
          </Link>
        </div>
      </div>

      {/* Stats Grid - Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Card 1: Patients */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <Users size={24} />
            </div>
            <span className="flex items-center text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
              <ArrowUpRight size={14} className="mr-1" /> +12%
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">Total Patients</h3>
          <p className="text-3xl font-bold text-gray-800">{stats.total_patients}</p>
        </div>

        {/* Card 2: Staff */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
              <Calendar size={24} />
            </div>
            <span className="flex items-center text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
              <ArrowUpRight size={14} className="mr-1" /> +5%
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">Total Staff</h3>
          <p className="text-3xl font-bold text-gray-800">{stats.total_staff}</p>
        </div>

        {/* Card 3: Departments */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center">
              <Building2 size={24} />
            </div>
            <span className="flex items-center text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
              Active
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">Departments</h3>
          <p className="text-3xl font-bold text-gray-800">{stats.total_departments}</p>
        </div>

        {/* Card 4: Revenue */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
              <DollarSign size={24} />
            </div>
            <span className="flex items-center text-xs font-semibold text-red-600 bg-red-50 px-2 py-1 rounded-full">
              <ArrowDownRight size={14} className="mr-1" /> -2%
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">Revenue (This Month)</h3>
          <p className="text-3xl font-bold text-gray-800">${stats.revenue.toLocaleString()}</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Appointments Table (Dummy Data for now) */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-gray-800">Recent Appointments</h2>
            <button className="text-gray-400 hover:text-gray-600"><MoreHorizontal size={20} /></button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-sm">
                  <th className="p-4 font-medium">Patient Name</th>
                  <th className="p-4 font-medium">Doctor</th>
                  <th className="p-4 font-medium">Date & Time</th>
                  <th className="p-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-medium text-gray-800">Maria Okafor</td>
                  <td className="p-4 text-gray-600">Dr. Sarah Smith</td>
                  <td className="p-4 text-gray-600">Today, 10:30 AM</td>
                  <td className="p-4"><span className="px-2.5 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">Confirmed</span></td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-medium text-gray-800">James Wilson</td>
                  <td className="p-4 text-gray-600">Dr. Emily Chen</td>
                  <td className="p-4 text-gray-600">Today, 11:15 AM</td>
                  <td className="p-4"><span className="px-2.5 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">Pending</span></td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-medium text-gray-800">Aisha Khan</td>
                  <td className="p-4 text-gray-600">Dr. James Wilson</td>
                  <td className="p-4 text-gray-600">Today, 02:00 PM</td>
                  <td className="p-4"><span className="px-2.5 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">Confirmed</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-gray-100 text-center">
            <button className="text-sm font-medium text-[#0F4C3A] hover:underline">View All Appointments</button>
          </div>
        </div>

        {/* Staff List  */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-800">Recent Staff</h2>
            <span className="bg-blue-100 text-blue-600 text-xs font-bold px-2 py-1 rounded-full">{pendingStaff.length} New</span>
          </div>
          
          <div className="space-y-4">
            {pendingStaff.length > 0 ? pendingStaff.map((staff) => (
              <div key={staff.id} className="flex items-start gap-4 p-3 hover:bg-gray-50 rounded-xl transition-colors border border-gray-100">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-white ${staff.role === 'doctor' ? 'bg-blue-500' : 'bg-purple-500'}`}>
                  {staff.first_name[0]}{staff.last_name[0]}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-800 text-sm">{staff.first_name} {staff.last_name}</p>
                  <p className="text-xs text-gray-500 capitalize">{staff.role} {staff.department ? `- ${staff.department.name}` : ''}</p>
                  <div className="flex gap-2 mt-2">
                    <button className="flex-1 bg-green-50 text-green-600 text-xs font-semibold py-1.5 rounded hover:bg-green-100 transition-colors flex items-center justify-center gap-1">
                      <CheckCircle size={12} /> Approve
                    </button>
                    <button className="flex-1 bg-red-50 text-red-600 text-xs font-semibold py-1.5 rounded hover:bg-red-100 transition-colors flex items-center justify-center gap-1">
                      <XCircle size={12} /> Reject
                    </button>
                  </div>
                </div>
              </div>
            )) : (
              <p className="text-sm text-gray-500 text-center py-4">No recent staff registered.</p>
            )}
          </div>
          
          <Link to="/admin-dashboard/staff" className="block w-full mt-6 text-center text-sm font-medium text-[#0F4C3A] border border-gray-200 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            Manage All Staff
          </Link>
        </div>

      </div>
    </DashboardLayout>
  );
}