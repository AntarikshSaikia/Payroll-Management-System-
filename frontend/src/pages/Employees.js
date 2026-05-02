import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Employees() {

  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  const role = localStorage.getItem("user");

  useEffect(() => {
    if (!role) {
      navigate("/");
    } else {
      loadEmployees();
    }
  }, [role, navigate]);

  const loadEmployees = () => {
    axios.get("http://127.0.0.1:5000/api/employees")
      .then(res => setEmployees(res.data || []));
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  // 🔥 DELETE WITH CONFIRMATION
  const deleteEmployee = async (id) => {

    const confirmDelete = window.confirm("Are you sure you want to delete this employee?");

    if (!confirmDelete) return;

    try {
      await axios.delete(`http://127.0.0.1:5000/api/employees/${id}`);

      alert("Employee deleted successfully");

      loadEmployees(); // refresh table

    } catch {
      alert("Error deleting employee");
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
            <Link to="/dashboard"
              className={`nav-link ${location.pathname === "/dashboard" ? "text-warning fw-bold" : "text-white"}`}>
              Dashboard
            </Link>
          </li>

          {(role === "admin" || role === "hr") && (
            <li>
              <Link to="/add"
                className={`nav-link ${location.pathname === "/add" ? "text-warning fw-bold" : "text-white"}`}>
                Add Employee
              </Link>
            </li>
          )}

          {(role === "admin" || role === "hr") && (
            <li>
              <Link to="/employees"
                className={`nav-link ${location.pathname === "/employees" ? "text-warning fw-bold" : "text-white"}`}>
                View Employees
              </Link>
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

      {/* MAIN */}
      <div className="w-100" style={{ marginLeft: "230px" }}>

        {/* TOPBAR */}
        <div className="bg-light p-3 shadow-sm d-flex justify-content-between">
          <h4>Employees</h4>
          <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
        </div>

        {/* TABLE */}
        <div className="p-4">

          <div className="card p-4 shadow">

            {employees.length === 0 ? (
              <p>No employees found</p>
            ) : (
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Position</th>
                    <th>Salary</th>
                    <th>Attendance</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {employees.map(emp => (
                    <tr key={emp.id}>
                      <td>{emp.name}</td>
                      <td>{emp.position}</td>
                      <td>₹ {emp.salary}</td>
                      <td>{emp.attendance}</td>
                      <td>
                        <button 
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteEmployee(emp.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Employees;