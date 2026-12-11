import { Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import EmployeeProfile from "./pages/EmployeeProfile";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";

function App() {
  const user = useSelector((state) => state.user.currentUser);
  const favoritesKey = user?.email || "guest";
  const favorites = useSelector(
    (state) => state.user.favoritesByUser[favoritesKey] || [],
  );

  return (
    <div className="app-shell">
      <Navbar favoriteCount={favorites.length} />
      <div className="app-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Home favoritesOnly />} />
          <Route path="/employee/:id" element={<EmployeeProfile />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/register" element={<Auth />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
