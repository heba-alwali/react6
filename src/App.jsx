import { Navigate, Route, Routes } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import CustomerHome from './pages/CustomerHome.jsx';

export default function App() {
  return <Routes>
    <Route path="/" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/admin" element={<AdminDashboard />} />
    <Route path="/customer" element={<CustomerHome />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}
