import React, {
  useState
} from "react";

import axios from "axios";

import Layout from "../components/Layout";

function AddFaculty() {

  const [formData,
    setFormData] =
    useState({

      employee_id: "",
      name: "",
      department: "",
      position: "",

      basic_salary: "",
      da: "",
      hra: "",
      gsli: "",
      increment_amt: "",
      deduction: "",
      house_loan: "",
      gpf_deduction: "",
      other_insurance: "",
      medical_insurance: "",

      attendance: ""

    });

  // HANDLE CHANGE

  const handleChange =
    (e) => {

      setFormData({

        ...formData,

        [e.target.name]:
          e.target.value

      });

    };

  // SUBMIT FORM

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        await axios.post(

          "http://localhost:5000/api/employees",

          formData

        );

        alert(
          "Employee Added Successfully"
        );

        setFormData({

          employee_id: "",
          name: "",
          department: "",
          position: "",

          basic_salary: "",
          da: "",
          hra: "",
          gsli: "",
          increment_amt: "",
          deduction: "",
          house_loan: "",
          gpf_deduction: "",
          other_insurance: "",
          medical_insurance: "",

          attendance: ""

        });

      } catch (error) {

        console.log(error);

        alert(
          "Error adding employee"
        );

      }

    };

  return (

    <Layout>

      <div
        style={{
          width: "100%",
          boxSizing: "border-box",
        }}
      >

        {/* PAGE HEADER */}

        <div className="mb-4">

          <h1
            style={{

              fontSize: "38px",

              fontWeight: "600",

              color: "#111827",

              marginBottom: "6px"

            }}
          >

            Add Faculty

          </h1>

          <p
            style={{

              color: "#64748b",

              fontSize: "16px",

              margin: 0

            }}
          >

            Add new employee and payroll details

          </p>

        </div>

        {/* FORM CARD */}

        <div
          className="card p-4"
          style={{

            border: "none",

            borderRadius: "24px",

            boxShadow:
              "0 8px 24px rgba(15,23,42,0.05)"

          }}
        >

          <form onSubmit={handleSubmit}>

            <div className="row">

              {/* EMPLOYEE ID */}

              <div className="col-md-4 mb-4">

                <label
                  className="mb-2 fw-semibold"
                >

                  Employee ID

                </label>

                <input
                  type="text"

                  name="employee_id"

                  value={formData.employee_id}

                  onChange={handleChange}

                  className="form-control"

                  required

                  style={{

                    height: "55px",

                    borderRadius: "14px"

                  }}
                />

              </div>

              {/* NAME */}

              <div className="col-md-4 mb-4">

                <label
                  className="mb-2 fw-semibold"
                >

                  Name

                </label>

                <input
                  type="text"

                  name="name"

                  value={formData.name}

                  onChange={handleChange}

                  className="form-control"

                  required

                  style={{

                    height: "55px",

                    borderRadius: "14px"

                  }}
                />

              </div>

              {/* DEPARTMENT */}

              <div className="col-md-4 mb-4">

                <label
                  className="mb-2 fw-semibold"
                >

                  Department

                </label>

                <select
                  name="department"

                  value={formData.department}

                  onChange={handleChange}

                  className="form-control"

                  required

                  style={{

                    height: "55px",

                    borderRadius: "14px"

                  }}
                >

                  <option value="">
                    Select Department
                  </option>

                  <option value="CSE">
                    CSE
                  </option>

                  <option value="ECE">
                    ECE
                  </option>

                  <option value="EE">
                    EE
                  </option>

                  <option value="Mechanical">
                    Mechanical
                  </option>

                  <option value="Civil">
                    Civil
                  </option>

                  <option value="Physics">
                    Physics
                  </option>

                  <option value="Mathematics">
                    Mathematics
                  </option>

                  <option value="FET">
                    FET
                  </option>

                </select>

              </div>

              {/* POSITION */}

              <div className="col-md-4 mb-4">

                <label
                  className="mb-2 fw-semibold"
                >

                  Designation

                </label>

                <input
                  type="text"

                  name="position"

                  value={formData.position}

                  onChange={handleChange}

                  className="form-control"

                  required

                  style={{

                    height: "55px",

                    borderRadius: "14px"

                  }}
                />

              </div>

              {/* BASIC SALARY */}

              <div className="col-md-4 mb-4">

                <label
                  className="mb-2 fw-semibold"
                >

                  Basic Salary

                </label>

                <input
                  type="number"

                  name="basic_salary"

                  value={formData.basic_salary}

                  onChange={handleChange}

                  className="form-control"

                  required

                  style={{

                    height: "55px",

                    borderRadius: "14px"

                  }}
                />

              </div>

              {/* DA */}

              <div className="col-md-4 mb-4">

                <label
                  className="mb-2 fw-semibold"
                >

                  DA

                </label>

                <input
                  type="number"

                  name="da"

                  value={formData.da}

                  onChange={handleChange}

                  className="form-control"

                  style={{

                    height: "55px",

                    borderRadius: "14px"

                  }}
                />

              </div>

              {/* HRA */}

              <div className="col-md-4 mb-4">

                <label
                  className="mb-2 fw-semibold"
                >

                  HRA

                </label>

                <input
                  type="number"

                  name="hra"

                  value={formData.hra}

                  onChange={handleChange}

                  className="form-control"

                  style={{

                    height: "55px",

                    borderRadius: "14px"

                  }}
                />

              </div>

              {/* GSLI */}

              <div className="col-md-4 mb-4">

                <label
                  className="mb-2 fw-semibold"
                >

                  GSLI

                </label>

                <input
                  type="number"

                  name="gsli"

                  value={formData.gsli}

                  onChange={handleChange}

                  className="form-control"

                  style={{

                    height: "55px",

                    borderRadius: "14px"

                  }}
                />

              </div>

              {/* INCREMENT */}

              <div className="col-md-4 mb-4">

                <label
                  className="mb-2 fw-semibold"
                >

                  Increment

                </label>

                <input
                  type="number"

                  name="increment_amt"

                  value={formData.increment_amt}

                  onChange={handleChange}

                  className="form-control"

                  style={{

                    height: "55px",

                    borderRadius: "14px"

                  }}
                />

              </div>

              {/* DEDUCTION */}

              <div className="col-md-4 mb-4">

                <label
                  className="mb-2 fw-semibold"
                >

                  Deduction

                </label>

                <input
                  type="number"

                  name="deduction"

                  value={formData.deduction}

                  onChange={handleChange}

                  className="form-control"

                  style={{

                    height: "55px",

                    borderRadius: "14px"

                  }}
                />

              </div>

              {/* HOUSE LOAN */}

              <div className="col-md-4 mb-4">

                <label
                  className="mb-2 fw-semibold"
                >

                  House Loan

                </label>

                <input
                  type="number"

                  name="house_loan"

                  value={formData.house_loan}

                  onChange={handleChange}

                  className="form-control"

                  style={{

                    height: "55px",

                    borderRadius: "14px"

                  }}
                />

              </div>

              {/* GPF */}

              <div className="col-md-4 mb-4">

                <label
                  className="mb-2 fw-semibold"
                >

                  GPF Deduction

                </label>

                <input
                  type="number"

                  name="gpf_deduction"

                  value={formData.gpf_deduction}

                  onChange={handleChange}

                  className="form-control"

                  style={{

                    height: "55px",

                    borderRadius: "14px"

                  }}
                />

              </div>

              {/* OTHER INSURANCE */}

              <div className="col-md-4 mb-4">

                <label
                  className="mb-2 fw-semibold"
                >

                  Other Insurance

                </label>

                <input
                  type="number"

                  name="other_insurance"

                  value={formData.other_insurance}

                  onChange={handleChange}

                  className="form-control"

                  style={{

                    height: "55px",

                    borderRadius: "14px"

                  }}
                />

              </div>

              {/* MEDICAL INSURANCE */}

              <div className="col-md-4 mb-4">

                <label
                  className="mb-2 fw-semibold"
                >

                  Medical Insurance

                </label>

                <input
                  type="number"

                  name="medical_insurance"

                  value={formData.medical_insurance}

                  onChange={handleChange}

                  className="form-control"

                  style={{

                    height: "55px",

                    borderRadius: "14px"

                  }}
                />

              </div>

              {/* ATTENDANCE */}

              <div className="col-md-4 mb-4">

                <label
                  className="mb-2 fw-semibold"
                >

                  Attendance %

                </label>

                <input
                  type="number"

                  name="attendance"

                  value={formData.attendance}

                  onChange={handleChange}

                  className="form-control"

                  required

                  style={{

                    height: "55px",

                    borderRadius: "14px"

                  }}
                />

              </div>

            </div>

            {/* SUBMIT BUTTON */}

            <button
              type="submit"

              style={{

                border: "none",

                background: "#2563eb",

                color: "white",

                padding: "12px 28px",

                borderRadius: "14px",

                fontWeight: "600",

                marginTop: "10px"

              }}
            >

              Add Employee

            </button>

          </form>

        </div>

      </div>

    </Layout>

  );

}

export default AddFaculty;