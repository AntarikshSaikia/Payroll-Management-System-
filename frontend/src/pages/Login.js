import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    let role = "";

    if (username === "admin" && password === "admin") {
      role = "admin";
    } else if (username === "hr" && password === "hr") {
      role = "hr";
    } else if (username === "finance" && password === "finance") {
      role = "finance";
    } else if (username === "emp" && password === "emp") {
      role = "employee";
    } else {
      alert("Invalid credentials");
      return;
    }

    console.log("Logged in as:", role); // debug

    localStorage.setItem("user", role);
    navigate("/dashboard");
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">

      <div className="card p-4 shadow" style={{ width: "350px" }}>

        <h3 className="text-center mb-3">Payroll Management System</h3>

        <form onSubmit={handleLogin}>

          <input
            type="text"
            placeholder="Username"
            className="form-control mb-3"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="form-control mb-3"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn btn-primary w-100">
            Login
          </button>

        </form>

        <p className="text-muted mt-3 text-center">
          admin/admin | hr/hr | finance/finance | emp/emp
        </p>

      </div>

    </div>
  );
}

export default Login;