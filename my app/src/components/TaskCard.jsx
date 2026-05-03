export default function TaskCard({ task, deleteTask, updateStatus }) {
  return (
    <div className="bg-white p-3 rounded-lg shadow mb-3 hover:shadow-md transition">

      <p className="font-medium">{task.title}</p>

      <select
        value={task.status}
        onChange={(e) => updateStatus(task.id, e.target.value)}
        className="mt-2 border p-1 w-full rounded"
      >
        <option value="todo">Todo</option>
        <option value="progress">In Progress</option>
        <option value="done">Done</option>
      </select>

      <button
        onClick={() => deleteTask(task.id)}
        className="text-red-500 text-sm mt-2"
      >
        Delete
      </button>

    </div>
  );
}