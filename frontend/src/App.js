import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddEmployee from "./pages/AddEmployee";
import Employees from "./pages/Employees";
import AIInsights from "./pages/AIInsights";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />   {/* 🔥 IMPORTANT */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add" element={<AddEmployee />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/ai" element={<AIInsights />} />
      </Routes>
    </Router>
  );
}

export default App;