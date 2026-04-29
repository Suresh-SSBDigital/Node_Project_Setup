import { Link, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function DashboardLayout() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true);

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <aside
        className={`bg-white shadow-lg p-5 transition-all duration-300 
        ${isOpen ? "w-64" : "w-20"}`}
      >
        <h2 className="text-xl font-bold mb-6">
          {isOpen ? "TDR Dashboard" : "TDR"}
        </h2>

        <nav className="space-y-3">
          <Link to="/dashboard" className="block p-2 hover:bg-gray-200 rounded">
            🏠 {isOpen && "Dashboard"}
          </Link>

          <Link to="/dashboard/profile" className="block p-2 hover:bg-gray-200 rounded">
            👤 {isOpen && "Profile"}
          </Link>

          <Link to="/dashboard/settings" className="block p-2 hover:bg-gray-200 rounded">
            ⚙️ {isOpen && "Settings"}
          </Link>
        </nav>
      </aside>

      {/* Right Section */}
      <div className="flex-1 flex flex-col">

        {/* 🔥 FIXED HEADER */}
        <header className="bg-white shadow px-6 py-4 flex items-center justify-between fixed top-0 left-0 right-0 z-10">

          {/* Left */}
          <div className="flex items-center gap-4">
            {/* Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-xl"
            >
              ☰
            </button>

            <h1 className="text-lg font-semibold">
              Dashboard
            </h1>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">

            <button className="text-xl">🔔</button>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-sm font-bold">
                U
              </div>
              <span className="text-sm font-medium">User</span>
            </div>

            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 text-sm"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Content (adjust for fixed header) */}
        <main className="flex-1 p-6 mt-16">
          <Outlet />
        </main>

      </div>
    </div>
  );
}