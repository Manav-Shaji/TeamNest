import { Navigate, Route, Routes } from "react-router-dom";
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

function App() {
  const user = useSelector((state) => state.user.currentUser);
  const favoritesKey = user?.email || "guest";
  const favorites = useSelector(
    (state) => state.user.favoritesByUser[favoritesKey] || [],
  );

  return (
    <div className="app-shell">
      <ToastContainer position="top-right" autoClose={2000} />
      <Navbar favoriteCount={favorites.length} />
      <div className="app-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Home favoritesOnly />} />
          <Route path="/employee/:id" element={<EmployeeProfile />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/register" element={<Auth />} />
          <Route path="/profile" element={<Profile />} />
          <Route
            path="/admin/accounts"
            element={
              user?.role === "admin" ? (
                <AccountManagement />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
          <Route
            path="/admin"
            element={
              user?.role === "admin" ? (
                <Navigate to="/admin/accounts" replace />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </div>
  );
}

export default App;
