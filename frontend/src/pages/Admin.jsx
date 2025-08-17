import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

function Admin() {
  const { user, token } = useContext(AuthContext);
  const [message, setMessage] = useState("");

    if (!user || user.role !== "admin") return <p className="p-4">Admins only</p>;

  useEffect(() => {
    if (token) {
      axios.get("http://localhost:5000/api/admin", {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => setMessage(res.data.message))
      .catch(() => setMessage("Access denied"));
    }
  }, [token]);

  if (!user) return <p className="p-4">Please log in</p>;
  if (user.role !== "admin") return <p className="p-4">Admins only</p>;

  return (
      <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Admin Dashboard</h2>
      <p className="mb-4">Manage all tasks and users</p>
      <Tasks /> {/* Users can see all tasks now via backend logic */}
    </div>
  );
}

export default Admin;
