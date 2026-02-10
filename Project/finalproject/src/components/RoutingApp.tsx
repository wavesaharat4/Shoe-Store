import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import Login from "./Login";
import Home from "./Home";
import EmployeesManager from "./EmployeesManager";
import AdminRoute from "./AdminRoute";

function NavBar() {
  const [user, setUser] = useState<any>(null);
  const location = useLocation();

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user") || "null");
    setUser(u);
  }, [location.pathname]);

  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <header className="sticky top-0 w-full z-50 bg-gradient-to-r from-blue-600 to-indigo-900 shadow-md">
      <div className="max-w-7xl mx-auto px-1 py-3 flex justify-between items-center">
        {/* โลโก้ */}
        <div className="flex items-center space-x-3">
          <img src="./image/logo.png" alt="Logo" className="w-20 h-20 object-contain" />
          <h1 className="text-xl font-bold text-white">Kai Koeb System</h1>
        </div>  

        {/* ลิงก์เมนู */}
        <nav className="flex items-center space-x-6">
          <Link
            to="/home"
            className="group relative text-white font-medium transition duration-300
               hover:text-yellow-300 hover:scale-105"
          >
            หน้าแรก
            {/* เอฟเฟกต์เส้นใต้เลื่อนขึ้น */}
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
          </Link>

          {user?.role === "admin" && (
            <Link
              to="/employees"
              className="group relative text-white font-medium transition duration-300
                 hover:text-yellow-300 hover:scale-105"
            >
              จัดการพนักงาน
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          )}

          {user && (
            <span className="text-white font-medium bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
              {user.full_name || user.username} ({user.role})
            </span>
          )}

          {!user ? (
            <Link
              to="/login"
              className="bg-white text-blue-700 px-4 py-1 rounded-lg font-semibold 
                 hover:bg-blue-100 hover:shadow-lg hover:-translate-y-[1px] 
                 transition-all duration-300"
            >
              เข้าสู่ระบบ
            </Link>
          ) : (
            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 hover:shadow-lg hover:-translate-y-[1px]
                 text-white px-4 py-1 rounded-lg font-semibold transition-all duration-300"
            >
              ออกจากระบบ
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default function RoutingApp() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <NavBar />
        <main className="p-6">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/home" element={<Home />} />
            <Route
              path="/employees"
              element={
                <AdminRoute>
                  <EmployeesManager />
                </AdminRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
