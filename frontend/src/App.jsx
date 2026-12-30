
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [editId, setEditId] = useState(null);

  const loadTasks = async () => {
    const response = await axios.get(API);
    setTasks(response.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const saveTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    const data = { title, description, status };

    if (editId) {
      await axios.put(`${API}/${editId}`, data);
    } else {
      await axios.post(API, data);
    }

    setTitle("");
    setDescription("");
    setStatus("Pending");
    setEditId(null);
    loadTasks();
  };

  const editTask = (task) => {
    setTitle(task.title);
    setDescription(task.description || "");
    setStatus(task.status);
    setEditId(task._id);
  };

  const deleteTask = async (id) => {
    if (window.confirm("Delete this task?")) {
      await axios.delete(`${API}/${id}`);
      loadTasks();
    }
  };

  return (
    <div className="container">
      <h1>Task Management System</h1>
      <p>Organize your daily activities</p>

      <div className="stats">
        <div>Total: {tasks.length}</div>
        <div>Pending: {
          tasks.filter(t => t.status === "Pending").length
        }</div>
        <div>Completed: {
          tasks.filter(t => t.status === "Completed").length
        }</div>
      </div>

      <form onSubmit={saveTask}>
        <h2>{editId ? "Edit Task" : "Add New Task"}</h2>

        <input
          placeholder="Task title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Task description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <button type="submit">
          {editId ? "Update Task" : "Add Task"}
        </button>
      </form>

      <h2>My Tasks</h2>

      {tasks.map(task => (
        <div className="task" key={task._id}>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <p>Status: {task.status}</p>

          <button onClick={() => editTask(task)}>
            Edit
          </button>

          <button onClick={() => deleteTask(task._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;