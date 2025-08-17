import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {
  const { user, logout } = useContext(AuthContext);

  if (!user)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-center text-lg p-4">
          Please log in to see your dashboard.
        </p>
      </div>
    );

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="p-6 bg-white shadow rounded text-center">
        <h2 className="text-2xl font-bold mb-2">Dashboard</h2>
        <p className="mb-4">
          Welcome, User #{user.id} (role: {user.role})
        </p>
        <button
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
