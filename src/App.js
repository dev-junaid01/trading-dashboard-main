import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import TailwindTest from "./TailwindTest";

function Settings() {
  return <h2>Settings Page</h2>;
}

function App() {
  return (
    <Router>
      <div style={{ display: "flex" }}>
        <Sidebar />
        <div style={{ marginLeft: "200px", padding: "20px", flex: 1 }}>
          <nav style={{ marginBottom: "20px" }}>
            <Link to="/" style={{ marginRight: "10px" }}>
              Dashboard
            </Link>
            <Link to="/settings" style={{ marginRight: "10px" }}>
              Settings
            </Link>
            <Link to="/tailwind-test">Tailwind Test</Link>
          </nav>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/tailwind-test" element={<TailwindTest />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
