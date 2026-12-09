import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import EmployeeProfile from "./pages/EmployeeProfile";
import Home from "./pages/Home";
import { useEmployees } from "./context/EmployeeContext";

function App() {
  const { favorites } = useEmployees();

  return (
    <div className="app-shell">
      <Navbar favoriteCount={favorites.length} />
      <div className="app-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Home favoritesOnly />} />
          <Route path="/employee/:id" element={<EmployeeProfile />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
