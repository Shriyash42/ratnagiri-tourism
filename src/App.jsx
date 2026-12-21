import { Link, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import ExplorePage from "./pages/ExplorePage";
import PlaceDetails from "./pages/PlaceDetails";
import StaysPage from "./pages/StaysPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// Admin pages
import AdminLogin from "./Admin/Pages/AdminLogin";
import AdminDashboard from "./Admin/Pages/AdminDashboard";

function ForgotPasswordNotice() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-5 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/15 bg-white/5 p-8 text-center backdrop-blur-xl">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-orange-400">
          Account Recovery
        </p>
        <h1 className="mt-4 text-3xl font-black">Reset Password</h1>
        <p className="mt-4 text-sm leading-7 text-slate-300">
          Password reset emails are not connected yet while the app runs in
          frontend preview mode. Backend authentication will enable live reset
          links later.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/login"
            className="flex-1 rounded-xl bg-orange-500 px-5 py-3 text-xs font-black uppercase tracking-wider text-white hover:bg-orange-600"
          >
            Back to Sign In
          </Link>
          <Link
            to="/"
            className="flex-1 rounded-xl border border-white/20 px-5 py-3 text-xs font-black uppercase tracking-wider text-white hover:bg-white hover:text-slate-950"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-5 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/15 bg-white/5 p-8 text-center backdrop-blur-xl">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-orange-400">
          404 · Page Not Found
        </p>
        <h1 className="mt-4 text-3xl font-black">Lost along the coast?</h1>
        <p className="mt-4 text-sm leading-7 text-slate-300">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/"
            className="flex-1 rounded-xl bg-orange-500 px-5 py-3 text-xs font-black uppercase tracking-wider text-white hover:bg-orange-600"
          >
            Back to Home
          </Link>
          <Link
            to="/explore"
            className="flex-1 rounded-xl border border-white/20 px-5 py-3 text-xs font-black uppercase tracking-wider text-white hover:bg-white hover:text-slate-950"
          >
            Explore Places
          </Link>
        </div>
      </div>
    </main>
  );
}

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
      <Route path="/forgot-password" element={<ForgotPasswordNotice />} />

      {/* Admin Panel */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />

      {/* Fallback */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
