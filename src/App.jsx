
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ExplorePage from "./pages/ExplorePage";
import PlaceDetails from "./pages/PlaceDetails";
import StaysPage from "./pages/StaysPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// Admin pages
import AdminLogin from "./Admin/Pages/AdminLogin";
import AdminDashboard from "./Admin/Pages/AdminDashboard";

function App() {
  return (
    <Routes>
      {/* Public Website */}
      <Route path="/" element={<Home />} />
      <Route path="/explore" element={<ExplorePage />} />
      <Route path="/place/:placeId" element={<PlaceDetails />} />
      <Route path="/stays" element={<StaysPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Admin Panel */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;
