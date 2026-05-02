import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate, useLocation } from "react-router-dom";

function AddEmployee() {

  const navigate = useNavigate();
  const location = useLocation();

  const role = localStorage.getItem("user");

  const [form, setForm] = useState({
    name: "",
    position: "",
    salary: "",
    attendance: ""
  });

  useEffect(() => {
    if (!role) {
      navigate("/");
    }
  }, [role, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://127.0.0.1:5000/api/employees", form);
      alert("Employee added");
      navigate("/employees");
    } catch (err) {
      alert("Error adding employee");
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
          <h4>Add Employee</h4>
          <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
        </div>

        {/* FORM */}
        <div className="p-4">

          <div className="card p-4 shadow" style={{ maxWidth: "500px" }}>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="name"
                placeholder="Name"
                className="form-control mb-3"
                onChange={handleChange}
              />

              <input
                type="text"
                name="position"
                placeholder="Position"
                className="form-control mb-3"
                onChange={handleChange}
              />

              <input
                type="number"
                name="salary"
                placeholder="Salary"
                className="form-control mb-3"
                onChange={handleChange}
              />

              <input
                type="number"
                name="attendance"
                placeholder="Attendance"
                className="form-control mb-3"
                onChange={handleChange}
              />

              <button className="btn btn-primary w-100">
                Add Employee
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddEmployee;