import { useEffect, useState, useMemo } from "react";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import { useTasks } from "../context/TaskContext";
import { fetchTasks } from "../api/tasks";

export default function Board() {
  const { tasks, setTasks } = useTasks();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔥 LOAD FROM API
  useEffect(() => {
    const loadTasks = async () => {
      setLoading(true);
      try {
        const apiTasks = await fetchTasks();
        setTasks(apiTasks);
      } catch (err) {
        setError("Failed to load tasks");
      }
      setLoading(false);
    };

    loadTasks();
  }, []);

  // ➕ ADD
  const addTask = (title) => {
    setTasks([
      ...tasks,
      { id: Date.now(), title, status: "todo" }
    ]);
  };

  //  DELETE
  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // UPDATE
  const updateStatus = (id, status) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, status } : t
    ));
  };

  const filteredTasks = useMemo(() => {
    return tasks
      .filter(t =>
        t.title.toLowerCase().includes(search.toLowerCase())
      )
      .filter(t =>
        filter === "all" ? true : t.status === filter
      );
  }, [tasks, search, filter]);

  const columns = ["todo", "progress", "done"];

  return (
    <div className="p-6 max-w-6xl mx-auto">

      <h1 className="text-2xl font-bold mb-4">Project Board</h1>

      <TaskForm addTask={addTask} />

      {/*  SEARCH + FILTER */}
      <div className="flex gap-4 mb-6">
        <input
          placeholder="Search tasks..."
          className="border p-2 flex-1 rounded"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="todo">Todo</option>
          <option value="progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>

      {/*  LOADING + ERROR */}
      {loading && <p className="text-blue-500 mb-4">Loading tasks...</p>}
      {error && <p className="text-red-500 mb-4">{error}</p>}

      {/*  BOARD */}
      <div className="grid grid-cols-3 gap-4">

        {columns.map(col => (
          <div key={col} className="bg-gray-100 p-4 rounded-lg">

            <h2 className="font-semibold mb-3 capitalize">{col}</h2>

            {filteredTasks
              .filter(t => t.status === col)
              .map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  deleteTask={deleteTask}
                  updateStatus={updateStatus}
                />
              ))}

          </div>
        ))}

      </div>

    </div>
  );
}