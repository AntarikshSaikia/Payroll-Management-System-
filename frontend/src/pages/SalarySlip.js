import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import html2pdf from "html2pdf.js";
import Layout from "../components/Layout";

function SalarySlip() {

  const [employees, setEmployees] = useState([]);
  const [department, setDepartment] = useState("All Departments");
  const [selectedEmployee, setSelectedEmployee] = useState("");

  const slipRef = useRef();

  const role = localStorage.getItem("role");
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const loggedInUsername = user.username;

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/employees");
      const data = res.data;

      if (role === "Employee") {
        const empData = data.find(
          (emp) => emp.employee_id === loggedInUsername
        );
        if (empData) {
          setEmployees([empData]);
          setSelectedEmployee(empData.employee_id);
        } else {
          setEmployees([]);
        }
      } else {
        setEmployees(data);
      }

    } catch (error) {
      console.log(error);
    }
  };

  const departments = [
    "All Departments",
    ...new Set(employees.map((emp) => emp.department)),
  ];

  const filteredEmployees =
    department === "All Departments"
      ? employees
      : employees.filter((emp) => emp.department === department);

  const employee = employees.find(
    (emp) => emp.employee_id === selectedEmployee
  );

  const downloadPDF = () => {
    const element = slipRef.current;
    const filename = employee.employee_id + "_SalarySlip.pdf";
    const options = {
      margin: 0.5,
      filename: filename,
      image: { type: "jpeg", quality: 1 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };
    html2pdf().set(options).from(element).save();
  };

  return (
    <Layout>
      <div style={{ width: "100%", boxSizing: "border-box" }}>

        <div className="mb-4">
          <h1 style={{ fontSize: "44px", fontWeight: "600", color: "#111827", marginBottom: "4px" }}>
            Salary Slip
          </h1>
          <p style={{ color: "#64748b", fontSize: "16px", margin: 0 }}>
            Generate and download employee salary slips
          </p>
        </div>

        {role === "Admin" && (
          <div
            className="card p-4 mb-4"
            style={{ border: "none", borderRadius: "24px", boxShadow: "0 8px 24px rgba(15,23,42,0.05)" }}
          >
            <div className="row">

              <div className="col-md-6 mb-3">
                <label className="mb-2" style={{ fontWeight: "600", fontSize: "16px" }}>
                  Select Department
                </label>
                <select
                  className="form-control"
                  value={department}
                  onChange={(e) => {
                    setDepartment(e.target.value);
                    setSelectedEmployee("");
                  }}
                  style={{ height: "52px", borderRadius: "14px", fontSize: "15px" }}
                >
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              <div className="col-md-6 mb-3">
                <label className="mb-2" style={{ fontWeight: "600", fontSize: "16px" }}>
                  Select Employee
                </label>
                <select
                  className="form-control"
                  value={selectedEmployee}
                  onChange={(e) => setSelectedEmployee(e.target.value)}
                  style={{ height: "52px", borderRadius: "14px", fontSize: "15px" }}
                >
                  <option value="">Choose Employee</option>
                  {filteredEmployees.map((emp) => (
                    <option key={emp.employee_id} value={emp.employee_id}>
                      {emp.employee_id} - {emp.name}
                    </option>
                  ))}
                </select>
              </div>

            </div>
          </div>
        )}

        {!employee && role === "Admin" && (
          <div
            className="card p-5 text-center"
            style={{ border: "none", borderRadius: "24px" }}
          >
            <h3 style={{ fontWeight: "600" }}>Select Employee</h3>
            <p style={{ color: "#64748b", marginTop: "10px", fontSize: "16px" }}>
              Choose department and employee to generate salary slip
            </p>
          </div>
        )}

        {!employee && role === "Employee" && (
          <div
            className="card p-5 text-center"
            style={{ border: "none", borderRadius: "24px" }}
          >
            <h3 style={{ fontWeight: "600" }}>No salary data found</h3>
            <p style={{ color: "#64748b", marginTop: "10px", fontSize: "16px" }}>
              Your employee ID ({loggedInUsername}) was not found in the system.
              Please contact your admin.
            </p>
          </div>
        )}

        {employee && (
          <div
            className="card p-5"
            style={{ border: "none", borderRadius: "24px", boxShadow: "0 8px 24px rgba(15,23,42,0.06)" }}
          >
            <div ref={slipRef}>

              <div className="text-center mb-4">
                <h2 style={{ fontWeight: "700", color: "#111827" }}>
                  Payroll Management System
                </h2>
                <p style={{ color: "#64748b" }}>Employee Salary Slip</p>
              </div>

              <hr />

              <div className="row mt-4 mb-4">
                <div className="col-md-6">
                  <p><strong>Employee ID:</strong> {employee.employee_id}</p>
                  <p><strong>Name:</strong> {employee.name}</p>
                  <p><strong>Department:</strong> {employee.department}</p>
                </div>
                <div className="col-md-6">
                  <p><strong>Designation:</strong> {employee.position}</p>
                  <p><strong>Attendance:</strong> {employee.attendance}%</p>
                  <p>
                    <strong>Status:</strong>{" "}
                    <span
                      style={{
                        background: employee.salary_paid ? "#dcfce7" : "#fee2e2",
                        color: employee.salary_paid ? "#166534" : "#991b1b",
                        padding: "4px 12px",
                        borderRadius: "999px",
                        fontWeight: "600",
                        fontSize: "13px",
                      }}
                    >
                      {employee.salary_paid ? "Paid" : "Pending"}
                    </span>
                  </p>
                </div>
              </div>

              <table className="table mt-4">
                <thead>
                  <tr>
                    <th>Component</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Basic Salary</td><td>Rs. {employee.basic_salary || 0}</td></tr>
                  <tr><td>DA</td><td>Rs. {employee.da || 0}</td></tr>
                  <tr><td>HRA</td><td>Rs. {employee.hra || 0}</td></tr>
                  <tr><td>GSLI</td><td>Rs. {employee.gsli || 0}</td></tr>
                  <tr><td>Increment</td><td>Rs. {employee.increment_amt || 0}</td></tr>
                  <tr><td>Deduction</td><td>Rs. {employee.deduction || 0}</td></tr>
                  <tr><td>House Loan</td><td>Rs. {employee.house_loan || 0}</td></tr>
                  <tr><td>GPF Deduction</td><td>Rs. {employee.gpf_deduction || 0}</td></tr>
                  <tr><td>Other Insurance</td><td>Rs. {employee.other_insurance || 0}</td></tr>
                  <tr><td>Medical Insurance</td><td>Rs. {employee.medical_insurance || 0}</td></tr>
                  <tr style={{ fontWeight: "700", fontSize: "16px", background: "#f8fafc" }}>
                    <td>Final Salary</td>
                    <td>Rs. {employee.final_salary || 0}</td>
                  </tr>
                </tbody>
              </table>

            </div>

            <div className="text-end mt-4">
              <button
                onClick={downloadPDF}
                style={{
                  border: "none",
                  background: "#4f46e5",
                  color: "white",
                  padding: "12px 28px",
                  borderRadius: "14px",
                  fontWeight: "600",
                  fontSize: "15px",
                  cursor: "pointer",
                }}
              >
                Download PDF
              </button>
            </div>

          </div>
        )}

      </div>
    </Layout>
  );
}

export default SalarySlip;