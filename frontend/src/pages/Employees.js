import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

import Layout from "../components/Layout";

import {

  Eye,

  Pencil,

  Trash2,

  Search,

  ArrowUpDown

} from "lucide-react";

function Employees() {

  const [employees, setEmployees] =
    useState([]);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [sortField, setSortField] =
    useState("");

  const [sortOrder, setSortOrder] =
    useState("asc");

  useEffect(() => {

    fetchEmployees();

  }, []);

  const fetchEmployees = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:5000/api/employees"
      );

      setEmployees(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const deleteEmployee = async (id) => {

    const confirmDelete =
      window.confirm(
        "Delete Employee?"
      );

    if (!confirmDelete) return;

    try {

      await axios.delete(

        `http://127.0.0.1:5000/api/employees/${id}`

      );

      fetchEmployees();

    } catch (error) {

      console.log(error);

    }

  };

  const handleSort = (field) => {

    const order =

      sortField === field
      && sortOrder === "asc"

      ?

      "desc"

      :

      "asc";

    setSortField(field);

    setSortOrder(order);

  };

  const filteredEmployees =
    employees

      .filter((emp) =>

        emp.name
          ?.toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          )

      )

      .sort((a, b) => {

        if (!sortField) return 0;

        let valA = a[sortField];

        let valB = b[sortField];

        if (
          typeof valA === "string"
        ) {

          valA = valA.toLowerCase();

          valB = valB.toLowerCase();

        }

        if (sortOrder === "asc") {

          return valA > valB ? 1 : -1;

        } else {

          return valA < valB ? 1 : -1;

        }

      });

  return (

    <Layout>

      {/* PAGE TITLE */}

<div className="mb-4">

  <h1
    style={{

      fontSize: "40px",

      fontWeight: "600",

      color: "#111827",

      marginBottom: "6px"

    }}
  >

    Employees

  </h1>

  <p
    style={{

      color: "#64748b",

      fontSize: "16px",

      margin: 0

    }}
  >

    Manage employee records and information

  </p>

</div>

      {/* SEARCH */}

      <div className="card p-3 mb-4">

        <div
          style={{
            position: "relative"
          }}
        >

          <Search
            size={18}
            style={{
              position: "absolute",

              top: "14px",

              left: "14px",

              color: "#64748b"
            }}
          />

          <input
            type="text"
            className="form-control ps-5"
            placeholder="Search employee..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(
                e.target.value
              )
            }
          />

        </div>

      </div>

      {/* TABLE */}

      <div className="card p-4">

        <div className="table-responsive">

          <table className="table align-middle">

            <thead>

              <tr>

                <th
                  onClick={() =>
                    handleSort(
                      "employee_id"
                    )
                  }
                  style={{
                    cursor: "pointer"
                  }}
                >

                  ID

                  <ArrowUpDown
                    size={14}
                    style={{
                      marginLeft: "6px"
                    }}
                  />

                </th>

                <th
                  onClick={() =>
                    handleSort("name")
                  }
                  style={{
                    cursor: "pointer"
                  }}
                >

                  Name

                  <ArrowUpDown
                    size={14}
                    style={{
                      marginLeft: "6px"
                    }}
                  />

                </th>

                <th
                  onClick={() =>
                    handleSort(
                      "department"
                    )
                  }
                  style={{
                    cursor: "pointer"
                  }}
                >

                  Department

                  <ArrowUpDown
                    size={14}
                    style={{
                      marginLeft: "6px"
                    }}
                  />

                </th>

                <th
                  onClick={() =>
                    handleSort(
                      "position"
                    )
                  }
                  style={{
                    cursor: "pointer"
                  }}
                >

                  Designation

                  <ArrowUpDown
                    size={14}
                    style={{
                      marginLeft: "6px"
                    }}
                  />

                </th>

                <th
                  onClick={() =>
                    handleSort(
                      "attendance"
                    )
                  }
                  style={{
                    cursor: "pointer"
                  }}
                >

                  Attendance

                  <ArrowUpDown
                    size={14}
                    style={{
                      marginLeft: "6px"
                    }}
                  />

                </th>

                <th
                  onClick={() =>
                    handleSort(
                      "final_salary"
                    )
                  }
                  style={{
                    cursor: "pointer"
                  }}
                >

                  Final Salary

                  <ArrowUpDown
                    size={14}
                    style={{
                      marginLeft: "6px"
                    }}
                  />

                </th>

                <th>

                  Status

                </th>

                <th>

                  Actions

                </th>

              </tr>

            </thead>

            <tbody>

              {

                filteredEmployees.map((emp) => (

                  <tr key={emp.id}>

                    <td>

                      {emp.employee_id}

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

                      {emp.position}

                    </td>

                    <td>

                      {emp.attendance}%

                    </td>

                    <td>

                      ₹ {emp.final_salary}

                    </td>

                    <td>

                      {

                        emp.salary_paid

                        ?

                        <span
                          className="badge"
                          style={{
                            background:
                              "#dcfce7",

                            color:
                              "#166534"
                          }}
                        >

                          Paid

                        </span>

                        :

                        <span
                          className="badge"
                          style={{
                            background:
                              "#fef3c7",

                            color:
                              "#92400e"
                          }}
                        >

                          Pending

                        </span>

                      }

                    </td>

                    <td>

                      <div
                        style={{
                          display: "flex",

                          gap: "10px"
                        }}
                      >

                        {/* VIEW */}

                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() =>
                            window.location.href =
                              `/employee/${emp.id}`
                          }
                        >

                          <Eye size={16} />

                        </button>

                        {/* EDIT */}

                        <button
                          className="btn btn-warning btn-sm"
                          onClick={() =>
                            window.location.href =
                              `/edit/${emp.id}`
                          }
                        >

                          <Pencil size={16} />

                        </button>

                        {/* DELETE */}

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            deleteEmployee(emp.id)
                          }
                        >

                          <Trash2 size={16} />

                        </button>

                      </div>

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

export default Employees;