import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  const role = localStorage.getItem("user");

  useEffect(() => {
    if (!role) {
      navigate("/");
    } else {
      axios
        .get("http://127.0.0.1:5000/api/employees")
        .then((res) => setEmployees(res.data || []))
        .catch(() => setEmployees([]));
    }
  }, [role, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const totalEmployees = employees.length;
  const totalSalary = employees.reduce(
    (sum, e) => sum + (Number(e.salary) || 0),
    0
  );

  // 📊 Chart data
  const chartData = {
    labels: employees.map((e) => e.name),
    datasets: [
      {
        label: "Salary",
        data: employees.map((e) => Number(e.salary) || 0)
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: true }
    }
  };

  return (
    <div className="d-flex">
      {/* SIDEBAR */}
      <div
        className="bg-dark text-white p-3"
        style={{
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
            <Link
              to="/dashboard"
              className={`nav-link ${
                location.pathname === "/dashboard"
                  ? "text-warning fw-bold"
                  : "text-white"
              }`}
            >
              Dashboard
            </Link>
          </li>

          {(role === "admin" || role === "hr") && (
            <li>
              <Link
                to="/add"
                className={`nav-link ${
                  location.pathname === "/add"
                    ? "text-warning fw-bold"
                    : "text-white"
                }`}
              >
                Add Employee
              </Link>
            </li>
          )}

          {(role === "admin" || role === "hr") && (
            <li>
              <Link
                to="/employees"
                className={`nav-link ${
                  location.pathname === "/employees"
                    ? "text-warning fw-bold"
                    : "text-white"
                }`}
              >
                View Employees
              </Link>
            </li>
          )}

          {(role === "admin" || role === "finance") && (
            <li>
              <Link
                to="/ai"
                className={`nav-link ${
                  location.pathname === "/ai"
                    ? "text-warning fw-bold"
                    : "text-white"
                }`}
              >
                Agentic AI
              </Link>
            </li>
          )}
        </ul>
      </div>

      {/* MAIN */}
      <div className="w-100" style={{ marginLeft: "230px" }}>
        {/* TOPBAR */}
        <div className="bg-light p-3 shadow-sm d-flex justify-content-between">
          <h4>Dashboard ({role})</h4>
          <button className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {/* CONTENT */}
        <div className="p-4">
          <h5>Welcome {role} 👋</h5>

          <div className="row mt-4">
            <div className="col-md-4">
              <div className="card p-4 bg-primary text-white shadow">
                <h6>Total Employees</h6>
                <h2>{totalEmployees}</h2>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-4 bg-success text-white shadow">
                <h6>Total Salary</h6>
                <h2>₹ {totalSalary}</h2>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-4 bg-warning text-dark shadow">
                <h6>System Health</h6>
                <h2 className="fw-bold">All Services Running</h2>
              </div>
            </div>
          </div>

          {/* 📊 CHART SECTION */}
          <div className="card p-4 mt-4 shadow">
            <h5 className="mb-3">Salary Distribution</h5>
            {employees.length === 0 ? (
              <p>No data to display</p>
            ) : (
              <Bar data={chartData} options={chartOptions} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;