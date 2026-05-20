import React from "react";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";

import Employees from "./pages/Employees";

import AddEmployee from "./pages/AddEmployee";

import SalarySlip from "./pages/SalarySlip";

import Complaints from "./pages/Complaints";

import Disbursement from "./pages/Disbursement";

import AIInsights from "./pages/AIInsights";

import EmployeeProfile from "./pages/EmployeeProfile";

import EditEmployee from "./pages/EditEmployee";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* LOGIN */}

        <Route
          path="/"
          element={<Login />}
        />

        {/* DASHBOARD */}

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* EMPLOYEES */}

        <Route
          path="/employees"
          element={<Employees />}
        />

        {/* ADD FACULTY */}

        <Route
          path="/add"
          element={<AddEmployee />}
        />

        {/* SALARY SLIP */}

        <Route
          path="/salary-slip"
          element={<SalarySlip />}
        />

        {/* COMPLAINTS */}

        <Route
          path="/complaints"
          element={<Complaints />}
        />

        {/* DISBURSEMENT */}

        <Route
          path="/disbursement"
          element={<Disbursement />}
        />

        {/* AI INSIGHTS */}

        <Route
          path="/ai-insights"
          element={<AIInsights />}
        />

        {/* EMPLOYEE PROFILE */}

        <Route
          path="/employee/:id"
          element={<EmployeeProfile />}
        />

        {/* EDIT EMPLOYEE */}

        <Route
          path="/edit/:id"
          element={<EditEmployee />}
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;