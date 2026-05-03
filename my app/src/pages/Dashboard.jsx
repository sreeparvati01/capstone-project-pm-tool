import { useTasks } from "../context/TaskContext";
import { PieChart, Pie, Tooltip } from "recharts";

export default function Dashboard() {
  const { tasks } = useTasks();

  const done = tasks.filter(t => t.status === "done").length;
  const pending = tasks.filter(t => t.status !== "done").length;

  const data = [
    { name: "Done", value: done },
    { name: "Pending", value: pending }
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
      <p className="text-gray-600 mb-6">
        Track your study progress and assignment completion
      </p>

      {/* STATS */}
      <div className="grid grid-cols-3 gap-4 mb-6">

        <div className="bg-white p-4 rounded shadow text-center">
          <h2 className="text-gray-500">Total Tasks</h2>
          <p className="text-2xl font-bold">{tasks.length}</p>
        </div>

        <div className="bg-white p-4 rounded shadow text-center">
          <h2 className="text-gray-500">Completed</h2>
          <p className="text-2xl font-bold text-green-500">{done}</p>
        </div>

        <div className="bg-white p-4 rounded shadow text-center">
          <h2 className="text-gray-500">Pending</h2>
          <p className="text-2xl font-bold text-red-500">{pending}</p>
        </div>

      </div>

      {/* CHART */}
      <div className="bg-white p-6 rounded shadow">

        <h2 className="text-xl font-semibold mb-2">
          Task Distribution
        </h2>

        <p className="text-gray-500 mb-4">
          This chart shows completed vs pending tasks.
        </p>

        {tasks.length === 0 ? (
          <p className="text-gray-400">
            No tasks available.
          </p>
        ) : (
          <PieChart width={300} height={300}>
            <Pie data={data} dataKey="value" />
            <Tooltip />
          </PieChart>
        )}

      </div>

    </div>
  );
}
