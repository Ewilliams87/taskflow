import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import '../styles/Dashboard.css'; // Import custom CSS

function Dashboard() {
  const { user, logout } = useContext(AuthContext);

  if (!user)
    return (
      <div className="dashboard-page">
        <p className="dashboard-message">
          Please log in to see your dashboard.
        </p>
      </div>
    );

  return (
    <div className="dashboard-page">
      <div className="dashboard-card">
        <h2>Dashboard</h2>
        <p>
          Welcome, User #{user.id} (role: {user.role})
        </p>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

export default Dashboard;
