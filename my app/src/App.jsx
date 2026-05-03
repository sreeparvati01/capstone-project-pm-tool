import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Board from "./pages/Board";
import About from "./pages/About";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-black dark:text-white transition">

          <Navbar dark={dark} setDark={setDark} />

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/board" element={<Board />} />
            <Route path="/about" element={<About />} />
          </Routes>

        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;