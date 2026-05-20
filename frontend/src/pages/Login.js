import React, {
  useState
} from "react";

import axios from "axios";

import {
  useNavigate
} from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({

      username: "",

      password: "",

      role: "Admin"
    });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response =
        await axios.post(

          "http://127.0.0.1:5000/api/login",

          formData

        );

      if (response.data.success) {

        /* SAVE USER */

        localStorage.setItem(

          "user",

          JSON.stringify(
            response.data.user
          )

        );

        localStorage.setItem(
          "role",
          formData.role
        );

        /* ROLE BASED REDIRECT */

        if (
          formData.role ===
          "Employee"
        ) {

          navigate(
            "/salary-slip"
          );

        } else {

          navigate(
            "/dashboard"
          );

        }

      } else {

        alert(
          "Invalid credentials"
        );

      }

    } catch (error) {

      console.log(error);

      alert(
        "Server Error"
      );

    }

  };

  return (

    <div
      style={{
        minHeight: "100vh",

        display: "flex",

        justifyContent:
          "center",

        alignItems: "center",

        background:
          "linear-gradient(135deg,#0f172a,#172554)",

        padding: "20px"
      }}
    >

      {/* LOGIN CARD */}

      <div
        style={{
          width: "100%",

          maxWidth: "520px",

          background:
            "rgba(255,255,255,0.92)",

          padding: "50px",

          borderRadius: "28px",

          boxShadow:
            "0 10px 40px rgba(0,0,0,0.25)"
        }}
      >

        {/* TITLE */}

        <div
          style={{
            textAlign: "center",

            marginBottom: "40px"
          }}
        >

          <h1
            style={{
              fontWeight: "800",

              marginBottom: "10px"
            }}
          >

            Login

          </h1>

          <p
            style={{
              color: "#64748b",

              margin: 0
            }}
          >

            Payroll Management System

          </p>

        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
        >

          {/* ROLE */}

          <div
            style={{
              marginBottom: "24px"
            }}
          >

            <label
              style={{
                fontWeight: "600",

                marginBottom: "10px",

                display: "block"
              }}
            >

              Role

            </label>

            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="form-control"
              style={{
                height: "58px",

                borderRadius: "16px"
              }}
            >

              <option>

                Admin

              </option>

              <option>

                Employee

              </option>

            </select>

          </div>

          {/* USERNAME */}

          <div
            style={{
              marginBottom: "24px"
            }}
          >

            <label
              style={{
                fontWeight: "600",

                marginBottom: "10px",

                display: "block"
              }}
            >

              Username

            </label>

            <input
              type="text"
              name="username"
              placeholder="Enter username"
              value={
                formData.username
              }
              onChange={handleChange}
              className="form-control"
              style={{
                height: "58px",

                borderRadius: "16px"
              }}
              required
            />

          </div>

          {/* PASSWORD */}

          <div
            style={{
              marginBottom: "32px"
            }}
          >

            <label
              style={{
                fontWeight: "600",

                marginBottom: "10px",

                display: "block"
              }}
            >

              Password

            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={
                formData.password
              }
              onChange={handleChange}
              className="form-control"
              style={{
                height: "58px",

                borderRadius: "16px"
              }}
              required
            />

          </div>

          {/* BUTTON */}

          <button
            type="submit"
            className="btn btn-primary w-100"
            style={{
              height: "58px",

              borderRadius: "16px",

              fontWeight: "700",

              fontSize: "18px",

              background:
                "linear-gradient(135deg,#4f46e5,#6366f1)",

              border: "none",

              boxShadow:
                "0 8px 20px rgba(99,102,241,0.35)"
            }}
          >

            Login

          </button>

        </form>

      </div>

    </div>

  );

}

export default Login;