import { Link } from "react-router-dom";

export default function Navbar({ dark, setDark }) {
  return (
    <div className="flex justify-between items-center px-6 py-4 shadow bg-white dark:bg-gray-800 transition">

      {/* LEFT */}
      <h1 className="text-lg font-bold text-blue-600">Smart Task</h1>

      {/* CENTER */}
      <div className="flex gap-6 font-medium">
        <Link className="hover:text-blue-500" to="/">Student Dashboard</Link>
        <Link className="hover:text-blue-500" to="/board">Study Planner</Link>
        <Link className="hover:text-blue-500" to="/about">Learn More</Link>
      </div>

      {/* RIGHT */}
      <button
        onClick={() => setDark(!dark)}
        className="bg-black text-white px-3 py-1 rounded hover:bg-gray-700 transition"
      >
        {dark ? "Light" : "Dark"}
      </button>

    </div>
  );
}