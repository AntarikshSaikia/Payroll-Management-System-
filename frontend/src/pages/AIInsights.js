import React from "react";

import Layout from "../components/Layout";

import {

  Activity,

  TriangleAlert

} from "lucide-react";

function AIInsights() {

  const employees = [

    {
      id: "TU003",
      name: "Dr. Priya Singh",
      department: "Mechanical",
      attendance: "42%"
    },

    {
      id: "TU008",
      name: "Dr. Amit Roy",
      department: "Civil",
      attendance: "51%"
    },

    {
      id: "TU014",
      name: "Dr. Neha Sharma",
      department: "ECE",
      attendance: "58%"
    }

  ];

  return (

    <Layout>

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

    AI Insights

  </h1>

  <p
    style={{

      color: "#64748b",

      fontSize: "16px",

      margin: 0

    }}
  >

    AI powered attendance and payroll insights

  </p>

</div>

      {/* ATTENDANCE CARD */}

      <div className="row mb-4">

        <div className="col-md-4">

          <div
            className="card p-4"
            style={{
              borderTop:
                "4px solid #6366f1"
            }}
          >

            <div
              className="d-flex justify-content-between align-items-center"
            >

              <div>

                <p
                  style={{
                    marginBottom: "10px"
                  }}
                >

                  Attendance Alerts

                </p>

                <h1>

                  {employees.length}

                </h1>

                <small
                  style={{
                    color: "#64748b"
                  }}
                >

                  Employees below threshold

                </small>

              </div>

              <div
                style={{
                  width: "60px",

                  height: "60px",

                  borderRadius: "18px",

                  background:
                    "#6366f115",

                  display: "flex",

                  justifyContent:
                    "center",

                  alignItems: "center"
                }}
              >

                <Activity
                  size={28}
                  color="#6366f1"
                />

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* EMPLOYEE TABLE */}

      <div className="card p-4">

        <div
          className="d-flex align-items-center gap-2 mb-4"
        >

          <TriangleAlert
            size={22}
            color="#ef4444"
          />

          <h3
            style={{
              margin: 0
            }}
          >

            Employees Requiring Attention

          </h3>

        </div>

        <div className="table-responsive">

          <table className="table align-middle">

            <thead>

              <tr>

                <th>ID</th>

                <th>Name</th>

                <th>Department</th>

                <th>Attendance</th>

                <th>Status</th>

              </tr>

            </thead>

            <tbody>

              {

                employees.map((emp) => (

                  <tr key={emp.id}>

                    <td>

                      {emp.id}

                    </td>

                    <td>

                      <strong>

                        {emp.name}

                      </strong>

                    </td>

                    <td>

                      {emp.department}

                    </td>

                    <td>

                      {emp.attendance}

                    </td>

                    <td>

                      <span
                        className="badge"
                        style={{
                          background:
                            "#fee2e2",

                          color:
                            "#b91c1c"
                        }}
                      >

                        Low Attendance

                      </span>

                    </td>

                  </tr>

                ))

              }

            </tbody>

          </table>

        </div>

      </div>

    </Layout>

  );

}

export default AIInsights;