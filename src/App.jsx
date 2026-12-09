import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import PatientRegister from './pages/register/PatientRegister';
import DoctorRegister from './pages/register/DoctorRegister';
import NurseRegister from './pages/register/NurseRegister';
import AdminRegister from './pages/register/AdminRegister';
import ProtectedRoute from './components/ProtectedRoute';
import PatientDashboard from './pages/dashboards/PatientDashboard';
import AdminDashboard from './pages/dashboards/AdminDashboard';
import StaffManagement from './pages/dashboards/StaffManagement';
import Home from './pages/Home';

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} /> 
      <Route path="/login" element={<Login />} /> 
      <Route path="/register/patient" element={<PatientRegister />} />
      <Route path="/register/doctor" element={<DoctorRegister />} />
      <Route path="/register/nurse" element={<NurseRegister />} />
      <Route path="/register/admin" element={<AdminRegister />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/patient-dashboard" element={<PatientDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-dashboard/staff" element={<StaffManagement />} />
        
      </Route>
    </Routes>
  );
}

export default App;