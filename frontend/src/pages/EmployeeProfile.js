import React, { useEffect, useState } from "react";

import axios from "axios";

import {
  useParams
} from "react-router-dom";

import Layout from "../components/Layout";

function EmployeeProfile() {

  const { id } = useParams();

  const [employee, setEmployee] =
    useState(null);

  useEffect(() => {

    fetchEmployee();

  }, []);

  const fetchEmployee = async () => {

    try {

      const response = await axios.get(

        `http://127.0.0.1:5000/api/employees`

      );

      const emp = response.data.find(

        (e) => e.id === parseInt(id)

      );

      setEmployee(emp);

    } catch (error) {

      console.log(error);

    }

  };

  if (!employee) {

    return (

      <Layout>

        <h3>

          Loading...

        </h3>

      </Layout>

    );

  }

  return (

    <Layout>

      <div className="card shadow p-4">

        <div className="d-flex justify-content-between align-items-center mb-4">

          <div>

            <h2>

              {employee.name}

            </h2>

            <p className="text-muted">

              {employee.position}

            </p>

          </div>

          <div>

            <span className="badge bg-success p-2">

              Active Employee

            </span>

          </div>

        </div>

        {/* BASIC INFO */}

        <div className="row">

          <div className="col-md-6 mb-4">

            <div className="card p-3">

              <h4 className="mb-3">

                Basic Information

              </h4>

              <p>

                <strong>ID:</strong>
                {" "}
                {employee.employee_id}

              </p>

              <p>

                <strong>Name:</strong>
                {" "}
                {employee.name}

              </p>

              <p>

                <strong>Department:</strong>
                {" "}
                {employee.department}

              </p>

              <p>

                <strong>Designation:</strong>
                {" "}
                {employee.position}

              </p>

            </div>

          </div>

          {/* SALARY INFO */}

          <div className="col-md-6 mb-4">

            <div className="card p-3">

              <h4 className="mb-3">

                Salary Information

              </h4>

              <p>

                <strong>Basic Salary:</strong>
                {" "}
                ₹ {employee.basic_salary}

              </p>

              <p>

                <strong>DA:</strong>
                {" "}
                ₹ {employee.da}

              </p>

              <p>

                <strong>HRA:</strong>
                {" "}
                ₹ {employee.hra}

              </p>

              <p>

                <strong>Increment:</strong>
                {" "}
                ₹ {employee.increment_amt}

              </p>

              <p>

                <strong>Final Salary:</strong>
                {" "}
                ₹ {employee.final_salary}

              </p>

            </div>

          </div>

        </div>

        {/* ATTENDANCE */}

        <div className="card p-3">

          <h4 className="mb-3">

            Attendance & Payroll Status

          </h4>

          <p>

            <strong>Attendance:</strong>
            {" "}
            {employee.attendance}%

          </p>

          <p>

            <strong>Payroll Status:</strong>
            {" "}

            {

              employee.salary_paid

              ?

              <span className="text-success">

                Paid

              </span>

              :

              <span className="text-danger">

                Pending

              </span>

            }

          </p>

        </div>

      </div>

    </Layout>

  );

}

export default EmployeeProfile;