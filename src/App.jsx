import { useState } from "react";
import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import Navbar from "./components/Navbar";
import EmployeeProfile from "./pages/EmployeeProfile";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import Footer from "./components/Footer";
import AccountManagement from "./Admin/AccountManagement.jsx";
import AdminDashboard from "./Admin/AdminDashboard.jsx";
import MyDashboard from "./pages/MyDashboard.jsx";
import DashboardLayout from "./components/DashboardLayout.jsx";

function PublicLayout({ favoriteCount }) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className={`public-workspace ${collapsed ? "sidebar-collapsed" : ""}`}>
      <Navbar favoriteCount={favoriteCount} collapsed={collapsed} onToggleSidebar={() => setCollapsed(value => !value)} />
      <div className="app-content">
        <Outlet />
        <Footer />
      </div>
    </div>
  );
}

function App() {
  const user = useSelector((state) => state.user.currentUser);
  const favoritesKey = user?.email || "guest";
  const favorites = useSelector(
    (state) => state.user.favoritesByUser[favoritesKey] || [],
  );

  return (
    <div className="app-shell">
      <ToastContainer position="bottom-center" autoClose={2600} />
      <Routes>
        <Route element={<PublicLayout favoriteCount={favorites.length} />}>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Home favoritesOnly />} />
          <Route path="/employee/:id" element={<EmployeeProfile />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/register" element={<Auth />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route element={user ? <DashboardLayout /> : <Navigate to="/login" replace />}>
          <Route path="/dashboard" element={<MyDashboard />} />
          <Route path="/admin/dashboard" element={user?.role === "admin" ? <AdminDashboard /> : <Navigate to="/" replace />} />
          <Route path="/admin/accounts" element={user?.role === "admin" ? <AccountManagement /> : <Navigate to="/" replace />} />
          <Route path="/admin" element={<Navigate to={user?.role === "admin" ? "/admin/dashboard" : "/"} replace />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
