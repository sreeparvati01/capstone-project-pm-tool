import { useState } from "react";

export default function About() {
  const [notifications, setNotifications] = useState(true);
  const [theme, setTheme] = useState("light");

  return (
    <div className="p-6 max-w-5xl mx-auto">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6">Learn More</h1>

      {/* PROJECT INFO */}
      <div className="bg-white p-5 rounded shadow mb-6">
        <h2 className="text-xl font-semibold mb-2">About This Project</h2>

        <p className="text-gray-700 mb-2">
          This application is designed to help students efficiently manage their assignments and track their study progress. It provides an organized platform to create, update, and monitor tasks, ensuring better time management and productivity
        </p>

       
      </div>

      {/* IMAGE SECTION */}
      <div className="grid grid-cols-2 gap-4 mb-6">

        <img
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
          alt="project"
          className="rounded shadow"
        />

        <img
          src="https://images.unsplash.com/photo-1557804506-669a67965ba0"
          alt="dashboard"
          className="rounded shadow"
        />

      </div>

      {/* SETTINGS SECTION */}
      <div className="bg-white p-5 rounded shadow">

        <h2 className="text-xl font-semibold mb-4">Settings</h2>

        {/* TOGGLE */}
        <div className="flex justify-between mb-3">
          <span>Enable Notifications</span>
          <input
            type="checkbox"
            checked={notifications}
            onChange={() => setNotifications(!notifications)}
          />
        </div>

        {/* SELECT */}
        <div className="flex justify-between">
          <span>Theme Preference</span>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="border p-1"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>

      </div>

    </div>
  );
}