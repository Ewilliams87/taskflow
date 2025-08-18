import { Link } from "react-router-dom";
import '../styles/DashboardLayout.css'; // Sidebar CSS

export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard-page">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="">TaskFlow</h2>
        <nav className="sidebar-nav">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/tasks">Tasks</Link>
          <Link to="/admin">Admin</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="dashboard-content">
        {children}
      </main>
    </div>
  );
}
