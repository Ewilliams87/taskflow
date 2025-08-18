import { NavLink } from "react-router-dom";
import '../styles/DashboardLayout.css'; // Import CSS

export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      
        <h1 className="sidebar-title">TaskFlow</h1>
        <nav className="sidebar-nav">
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Dashboard
          </NavLink>
          <NavLink to="/tasks" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            My Tasks
          </NavLink>
          <NavLink to="/admin" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Admin Panel
          </NavLink>
        </nav>
      

      {/* Main content */}
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}
