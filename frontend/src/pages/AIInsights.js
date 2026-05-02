import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate, useLocation } from "react-router-dom";

function AIInsights() {

  const [logs, setLogs] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  const role = localStorage.getItem("user");

  useEffect(() => {
    if (!role) {
      navigate("/");
    }
  }, [role, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const runAgent = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/api/agent");
      setLogs(res.data || []);
    } catch {
      setLogs(["Error running AI"]);
    }
  };

  return (
    <div className="d-flex">

      <div className="bg-dark text-white p-3" style={{
    width: "230px",
    height: "100vh",
    position: "fixed",
    left: 0,
    top: 0
  }}
>
        <h4 className="mb-4">Payroll Management System</h4>

        <ul className="nav flex-column">

          <li>
            <Link to="/dashboard"
              className={`nav-link ${location.pathname === "/dashboard" ? "text-warning fw-bold" : "text-white"}`}>
              Dashboard
            </Link>
          </li>

          {(role === "admin" || role === "hr") && (
            <li>
              <Link to="/add" className="nav-link text-white">Add Employee</Link>
            </li>
          )}

          {(role === "admin" || role === "hr") && (
            <li>
              <Link to="/employees" className="nav-link text-white">View Employees</Link>
            </li>
          )}

          {(role === "admin" || role === "finance") && (
            <li>
              <Link to="/ai"
                className={`nav-link ${location.pathname === "/ai" ? "text-warning fw-bold" : "text-white"}`}>
                Agentic AI
              </Link>
            </li>
          )}

        </ul>
      </div>

      <div className="w-100" style={{ marginLeft: "230px" }}>

        <div className="bg-light p-3 shadow-sm d-flex justify-content-between">
          <h4>AI Insights </h4>
          <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
        </div>

        <div className="p-4">

          <button className="btn btn-warning mb-4" onClick={runAgent}>
            ⚡ Run AI Agent
          </button>

          <div className="card p-4 shadow">

            {logs.length === 0 ? (
              <p>No AI actions yet</p>
            ) : (
              logs.map((log, i) => (
                <div key={i} className="alert alert-warning">
                   {log}
                </div>
              ))
            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default AIInsights;