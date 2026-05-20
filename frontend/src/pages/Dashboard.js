import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import { Users, Building2, IndianRupee, Clock3, Eye, EyeOff } from "lucide-react";

function Dashboard() {

  const [employees, setEmployees] = useState([]);
  const [showTopPayroll, setShowTopPayroll] = useState(false);
  const [showSummaryPayroll, setShowSummaryPayroll] = useState(false);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/employees");
      setEmployees(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const totalEmployees = employees.length;

  const totalDepartments = new Set(employees.map((e) => e.department)).size;

  const totalPayroll = employees.reduce(
    (sum, e) => sum + Number(e.final_salary || 0),
    0
  );

  const paidSalaries = employees.filter((e) => e.salary_paid === 1).length;

  const pendingSalaries = employees.filter((e) => e.salary_paid === 0).length;

  const iconBox = (bg) => ({
    width: "56px",
    height: "56px",
    borderRadius: "16px",
    background: bg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  });

  const cardStyle = {
    border: "none",
    borderRadius: "20px",
    boxShadow: "0 2px 16px rgba(15,23,42,0.08)",
    padding: "24px",
    height: "100%",
  };

  const sectionCard = {
    border: "none",
    borderRadius: "20px",
    boxShadow: "0 2px 16px rgba(15,23,42,0.08)",
  };

  const innerBox = {
    border: "1px solid #f1f5f9",
    borderRadius: "16px",
    padding: "24px",
  };

  const labelText = {
    color: "#64748b",
    fontSize: "15px",
    fontWeight: "500",
    marginBottom: "10px",
    margin: 0,
  };

  const rowBetween = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
  };

  const eyeWrap = {
    cursor: "pointer",
    color: "#94a3b8",
    display: "flex",
    alignItems: "center",
  };

  return (
    <Layout>
      <div style={{ width: "100%", boxSizing: "border-box" }}>

        <div className="mb-4">
          <h1 style={{ fontSize: "40px", fontWeight: "600", color: "#111827", marginBottom: "4px" }}>
            Dashboard
          </h1>
          <p style={{ color: "#64748b", fontSize: "16px", margin: 0 }}>
            Payroll overview and employee insights
          </p>
        </div>

        <div className="row g-4 mb-4">

          <div className="col-md-3">
            <div className="card" style={cardStyle}>
              <div style={rowBetween}>
                <div>
                  <p style={{ ...labelText, marginBottom: "12px" }}>Employees</p>
                  <h2 style={{ fontSize: "48px", fontWeight: "700", color: "#111827", margin: 0, lineHeight: 1 }}>
                    {totalEmployees}
                  </h2>
                </div>
                <div style={iconBox("#eef2ff")}>
                  <Users size={26} color="#6366f1" />
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card" style={cardStyle}>
              <div style={rowBetween}>
                <div>
                  <p style={{ ...labelText, marginBottom: "12px" }}>Departments</p>
                  <h2 style={{ fontSize: "48px", fontWeight: "700", color: "#111827", margin: 0, lineHeight: 1 }}>
                    {totalDepartments}
                  </h2>
                </div>
                <div style={iconBox("#e0f2fe")}>
                  <Building2 size={26} color="#0ea5e9" />
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card" style={cardStyle}>
              <div style={rowBetween}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ ...labelText, marginBottom: "12px" }}>Monthly Payroll</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <h2 style={{ fontSize: "26px", fontWeight: "700", color: "#111827", margin: 0, lineHeight: 1 }}>
                      {showTopPayroll ? "Rs." + totalPayroll.toLocaleString() : "••••••"}
                    </h2>
                    <div onClick={() => setShowTopPayroll(!showTopPayroll)} style={eyeWrap}>
                      {showTopPayroll ? <EyeOff size={18} /> : <Eye size={18} />}
                    </div>
                  </div>
                </div>
                <div style={iconBox("#dcfce7")}>
                  <IndianRupee size={26} color="#10b981" />
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card" style={cardStyle}>
              <div style={rowBetween}>
                <div>
                  <p style={{ ...labelText, marginBottom: "12px" }}>Pending Salaries</p>
                  <h2 style={{ fontSize: "48px", fontWeight: "700", color: "#f59e0b", margin: 0, lineHeight: 1 }}>
                    {pendingSalaries}
                  </h2>
                </div>
                <div style={iconBox("#fef3c7")}>
                  <Clock3 size={26} color="#f59e0b" />
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="card p-4 mb-4" style={sectionCard}>
          <h5 style={{ fontWeight: "600", color: "#111827", marginBottom: "20px", fontSize: "18px" }}>
            Payroll Summary
          </h5>
          <div className="row g-4">

            <div className="col-md-4">
              <div style={innerBox}>
                <p style={{ color: "#64748b", fontSize: "15px", fontWeight: "500", marginBottom: "14px" }}>
                  Total Payroll
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <h3 style={{ fontWeight: "700", color: "#111827", margin: 0, fontSize: "26px" }}>
                    {showSummaryPayroll ? "Rs." + totalPayroll.toLocaleString() : "••••••••"}
                  </h3>
                  <div onClick={() => setShowSummaryPayroll(!showSummaryPayroll)} style={eyeWrap}>
                    {showSummaryPayroll ? <EyeOff size={18} /> : <Eye size={18} />}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div style={innerBox}>
                <p style={{ color: "#64748b", fontSize: "15px", fontWeight: "500", marginBottom: "14px" }}>
                  Total Employees
                </p>
                <h3 style={{ fontWeight: "700", color: "#111827", margin: 0, fontSize: "36px" }}>
                  {totalEmployees}
                </h3>
              </div>
            </div>

            <div className="col-md-4">
              <div style={innerBox}>
                <p style={{ color: "#64748b", fontSize: "15px", fontWeight: "500", marginBottom: "14px" }}>
                  Paid This Month
                </p>
                <h3 style={{ fontWeight: "700", color: "#16a34a", margin: 0, fontSize: "36px" }}>
                  {paidSalaries}
                  <span style={{ fontSize: "18px", color: "#64748b", fontWeight: "500" }}>
                    {" / "}{totalEmployees}
                  </span>
                </h3>
              </div>
            </div>

          </div>
        </div>

      </div>
    </Layout>
  );
}

export default Dashboard;