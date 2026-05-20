import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

import {
  useNavigate,
  useParams
} from "react-router-dom";

import Layout from "../components/Layout";

function EditEmployee() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({

      employee_id: "",

      name: "",

      department: "",

      position: "",

      basic_salary: "",

      da: "",

      hra: "",

      attendance: ""

    });

  useEffect(() => {

    fetchEmployee();

  }, [id]);

  const fetchEmployee = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:5000/api/employees"
      );

      const employee = response.data.find(
        (emp) => emp.id === parseInt(id)
      );

      if (employee) {

        setFormData({

          employee_id:
            employee.employee_id || "",

          name:
            employee.name || "",

          department:
            employee.department || "",

          position:
            employee.position || "",

          basic_salary:
            employee.basic_salary || "",

          da:
            employee.da || "",

          hra:
            employee.hra || "",

          attendance:
            employee.attendance || ""

        });

      }

    } catch (error) {

      console.log(error);

    }

  };

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.put(

        `http://127.0.0.1:5000/api/employees/${id}`,

        formData

      );

      alert(
        "Employee Updated Successfully"
      );

      navigate("/employees");

    } catch (error) {

      console.log(error);

      alert(
        "Error Updating Employee"
      );

    }

  };

  return (

    <Layout>

      <div className="card shadow p-4">

        <h2 className="mb-4">

          Edit Employee

        </h2>

        <form onSubmit={handleSubmit}>

          <div className="row">

            {/* EMPLOYEE ID */}

            <div className="col-md-6 mb-3">

              <label>

                Employee ID

              </label>

              <input
                type="text"
                className="form-control"
                name="employee_id"
                value={formData.employee_id}
                onChange={handleChange}
              />

            </div>

            {/* NAME */}

            <div className="col-md-6 mb-3">

              <label>

                Name

              </label>

              <input
                type="text"
                className="form-control"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />

            </div>

            {/* DEPARTMENT */}

            <div className="col-md-6 mb-3">

              <label>

                Department

              </label>

              <input
                type="text"
                className="form-control"
                name="department"
                value={formData.department}
                onChange={handleChange}
              />

            </div>

            {/* DESIGNATION */}

            <div className="col-md-6 mb-3">

              <label>

                Designation

              </label>

              <input
                type="text"
                className="form-control"
                name="position"
                value={formData.position}
                onChange={handleChange}
              />

            </div>

            {/* BASIC SALARY */}

            <div className="col-md-4 mb-3">

              <label>

                Basic Salary

              </label>

              <input
                type="number"
                className="form-control"
                name="basic_salary"
                value={formData.basic_salary}
                onChange={handleChange}
              />

            </div>

            {/* DA */}

            <div className="col-md-4 mb-3">

              <label>

                DA

              </label>

              <input
                type="number"
                className="form-control"
                name="da"
                value={formData.da}
                onChange={handleChange}
              />

            </div>

            {/* HRA */}

            <div className="col-md-4 mb-3">

              <label>

                HRA

              </label>

              <input
                type="number"
                className="form-control"
                name="hra"
                value={formData.hra}
                onChange={handleChange}
              />

            </div>

            {/* ATTENDANCE */}

            <div className="col-md-6 mb-3">

              <label>

                Attendance

              </label>

              <input
                type="number"
                className="form-control"
                name="attendance"
                value={formData.attendance}
                onChange={handleChange}
              />

            </div>

          </div>

          <button
            type="submit"
            className="btn btn-warning"
          >

            Update Employee

          </button>

        </form>

      </div>

    </Layout>

  );

}

export default EditEmployee;