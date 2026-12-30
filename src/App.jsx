import { lazy, Suspense, useState } from "react";
import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Footer from "./components/Footer";
import DashboardLayout from "./components/DashboardLayout.jsx";

const EMPTY_LIST = [];

// Load other pages only when the user opens them.
const EmployeeProfile = lazy(() => import("./pages/EmployeeProfile"));
const Auth = lazy(() => import("./pages/Auth"));
const Profile = lazy(() => import("./pages/Profile"));
const AccountManagement = lazy(() => import("./Admin/AccountManagement.jsx"));
const AdminDashboard = lazy(() => import("./Admin/AdminDashboard.jsx"));
const MyDashboard = lazy(() => import("./pages/MyDashboard.jsx"));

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
    (state) => state.user.favoritesByUser[favoritesKey] || EMPTY_LIST,
  );

  return (
    <div className="app-shell">
      <ToastContainer position="bottom-center" autoClose={2600} />
      <Suspense fallback={<div className="route-loading" role="status">Loading page...</div>}>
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
      </Suspense>
    </div>
  );
}

export default App;
