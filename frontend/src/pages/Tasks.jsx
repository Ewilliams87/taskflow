import "../styles/Tasks.css"; // Import the CSS file
import DashboardLayout from "../components/DashboardLayout";
import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

function Tasks() {
  const { token } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (taskData) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/tasks",
        taskData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTasks((prev) => [{ id: res.data.id, completed: 0, ...taskData }, ...prev]);
    } catch (err) {
      console.error("Failed to add task:", err.response?.data || err);
    }
  };

  const toggleComplete = async (task) => {
    try {
      await axios.put(
        `http://localhost:5000/api/tasks/${task.id}`,
        { ...task, completed: !task.completed },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTask = async (task) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${task.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
      <div className="tasks-container">
        <h2 className="tasks-title">My Tasks</h2>

        <div className="tasks-form">
          <TaskForm onSubmit={addTask} />
        </div>

        {tasks.length === 0 ? (
          <p className="tasks-empty">No tasks yet</p>
        ) : (
          <div className="tasks-grid">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={toggleComplete}
                onDelete={deleteTask}
              />
            ))}
          </div>
        )}
      </div>
  );
}

export default Tasks;
