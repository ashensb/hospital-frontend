import DashboardLayout from '../../components/DashboardLayout';
import { Users, Activity, DollarSign, Calendar, ArrowUpRight, ArrowDownRight, MoreHorizontal, CheckCircle, Clock } from 'lucide-react';

export default function AdminDashboard() {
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
          <button className="bg-[#0F4C3A] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#0b3a2c] transition-colors shadow-sm">
            + New Staff
          </button>
        </div>
      </div>

      {/* Stats Grid - Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Card 1 */}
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
          <p className="text-3xl font-bold text-gray-800">1,245</p>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
              <Calendar size={24} />
            </div>
            <span className="flex items-center text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
              <ArrowUpRight size={14} className="mr-1" /> +5%
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">Appointments Today</h3>
          <p className="text-3xl font-bold text-gray-800">48</p>
        </div>

        {/* Card 3 */}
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
          <p className="text-3xl font-bold text-gray-800">$124,500</p>
        </div>

        {/* Card 4 */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
              <Activity size={24} />
            </div>
            <span className="flex items-center text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
              <ArrowUpRight size={14} className="mr-1" /> +8%
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">Available Beds</h3>
          <p className="text-3xl font-bold text-gray-800">32 <span className="text-lg text-gray-400 font-normal">/ 150</span></p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Appointments Table */}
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
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-medium text-gray-800">Robert Brown</td>
                  <td className="p-4 text-gray-600">Dr. Sarah Smith</td>
                  <td className="p-4 text-gray-600">Tomorrow, 09:00 AM</td>
                  <td className="p-4"><span className="px-2.5 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">Scheduled</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-gray-100 text-center">
            <button className="text-sm font-medium text-[#0F4C3A] hover:underline">View All Appointments</button>
          </div>
        </div>

        {/* Staff Approval Requests */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-800">Pending Approvals</h2>
            <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded-full">3 New</span>
          </div>
          
          <div className="space-y-4">
            {/* Request 1 */}
            <div className="flex items-start gap-4 p-3 hover:bg-gray-50 rounded-xl transition-colors">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold">JS</div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-sm">Dr. John Smith</p>
                <p className="text-xs text-gray-500 mb-2">Cardiology Department</p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-green-50 text-green-600 text-xs font-semibold py-1.5 rounded hover:bg-green-100 transition-colors">Approve</button>
                  <button className="flex-1 bg-red-50 text-red-600 text-xs font-semibold py-1.5 rounded hover:bg-red-100 transition-colors">Reject</button>
                </div>
              </div>
            </div>

            {/* Request 2 */}
            <div className="flex items-start gap-4 p-3 hover:bg-gray-50 rounded-xl transition-colors">
              <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold">SJ</div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-sm">Sarah Johnson</p>
                <p className="text-xs text-gray-500 mb-2">Nurse - Ward 4B</p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-green-50 text-green-600 text-xs font-semibold py-1.5 rounded hover:bg-green-100 transition-colors">Approve</button>
                  <button className="flex-1 bg-red-50 text-red-600 text-xs font-semibold py-1.5 rounded hover:bg-red-100 transition-colors">Reject</button>
                </div>
              </div>
            </div>

            {/* Request 3 */}
            <div className="flex items-start gap-4 p-3 hover:bg-gray-50 rounded-xl transition-colors">
              <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold">AD</div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-sm">Admin User</p>
                <p className="text-xs text-gray-500 mb-2">IT Department</p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-green-50 text-green-600 text-xs font-semibold py-1.5 rounded hover:bg-green-100 transition-colors">Approve</button>
                  <button className="flex-1 bg-red-50 text-red-600 text-xs font-semibold py-1.5 rounded hover:bg-red-100 transition-colors">Reject</button>
                </div>
              </div>
            </div>
          </div>
          
          <button className="w-full mt-4 text-sm font-medium text-[#0F4C3A] border border-gray-200 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            View All Requests
          </button>
        </div>

      </div>
    </DashboardLayout>
  );
}