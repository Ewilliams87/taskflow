import { NavLink } from "react-router-dom";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-800 text-white p-6 flex flex-col">
        <h1 className="text-2xl font-bold mb-6"></h1>
        <nav className="flex flex-col gap-3">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `hover:bg-blue-700 px-3 py-2 rounded ${isActive ? "bg-blue-900" : ""}`
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/tasks"
            className={({ isActive }) =>
              `hover:bg-blue-700 px-3 py-2 rounded ${isActive ? "bg-blue-900" : ""}`
            }
          >
            My Tasks
          </NavLink>
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `hover:bg-blue-700 px-3 py-2 rounded ${isActive ? "bg-blue-900" : ""}`
            }
          >
            Admin Panel
          </NavLink>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 flex items-center justify-center">
        {children}
      </main>
    </div>
  );
}
