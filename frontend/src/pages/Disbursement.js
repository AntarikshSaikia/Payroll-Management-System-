import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

import Layout from "../components/Layout";

function Disbursement() {

  const [employees,
    setEmployees] =
    useState([]);

  const [search,
    setSearch] =
    useState("");

  const [sortField,
    setSortField] =
    useState("");

  const [sortOrder,
    setSortOrder] =
    useState("asc");

  useEffect(() => {

    fetchEmployees();

  }, []);

  // FETCH EMPLOYEES

  const fetchEmployees =
    async () => {

      try {

        const res =
          await axios.get(
            "http://localhost:5000/api/employees"
          );

        setEmployees(
          res.data
        );

      } catch (error) {

        console.log(error);

      }

    };

  // SORTING

  const handleSort =
    (field) => {

      const order =

        sortField === field
        && sortOrder === "asc"

          ?

          "desc"

          :

          "asc";

      setSortField(field);

      setSortOrder(order);

      const sorted =
        [...employees].sort(
          (a, b) => {

            if (
              a[field] < b[field]
            ) {

              return order === "asc"
                ? -1
                : 1;

            }

            if (
              a[field] > b[field]
            ) {

              return order === "asc"
                ? 1
                : -1;

            }

            return 0;

          }
        );

      setEmployees(sorted);

    };

  // MARK PAID

  const markAsPaid =
    async (id) => {

      try {

        await axios.put(
          `http://localhost:5000/api/employees/pay/${id}`
        );

        fetchEmployees();

      } catch (error) {

        console.log(error);

      }

    };

  // MARK PENDING

  const markAsPending =
    async (id) => {

      try {

        await axios.put(
          `http://localhost:5000/api/employees/pending/${id}`
        );

        fetchEmployees();

      } catch (error) {

        console.log(error);

      }

    };

  // SEARCH FILTER

  const filteredEmployees =
    employees.filter((emp) =>

      emp.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (

    <Layout>

      <div
        style={{
          width: "100%",
          boxSizing: "border-box",
        }}
      >

        {/* TITLE */}

        <div className="mb-4">

          <h1
            style={{

              fontSize: "38px",

              fontWeight: "600",

              color: "#111827",

              marginBottom: "6px"

            }}
          >

            Disbursement

          </h1>

          <p
            style={{

              color: "#64748b",

              fontSize: "16px",

              margin: 0

            }}
          >

            Manage employee salary payment status

          </p>

        </div>

        {/* SEARCH */}

        <div
          className="p-4 mb-4"
          style={{
            background: "#fff",
            borderRadius: "24px"
          }}
        >

          <input
            type="text"

            placeholder="Search employee..."

            value={search}

            onChange={(e) =>

              setSearch(
                e.target.value
              )

            }

            className="form-control"

            style={{
              height: "58px",
              borderRadius: "16px",
              fontSize: "18px"
            }}
          />

        </div>

        {/* TABLE */}

        <div
          className="p-4"
          style={{
            background: "#fff",
            borderRadius: "28px"
          }}
        >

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
                    ID ↑↓
                  </th>

                  <th
                    onClick={() =>
                      handleSort(
                        "name"
                      )
                    }
                    style={{
                      cursor: "pointer"
                    }}
                  >
                    Name ↑↓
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
                    Department ↑↓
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
                    Designation ↑↓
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
                    Final Salary ↑↓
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

                      <td
                        style={{
                          fontWeight: "600"
                        }}
                      >
                        {emp.name}
                      </td>

                      <td>
                        {emp.department}
                      </td>

                      <td>
                        {emp.position}
                      </td>

                      <td>
                        ₹ {emp.final_salary}
                      </td>

                      <td>

                        <span
                          style={{

                            background:
                              emp.salary_paid
                                ? "#dcfce7"
                                : "#fef3c7",

                            color:
                              emp.salary_paid
                                ? "#166534"
                                : "#92400e",

                            padding:
                              "6px 14px",

                            borderRadius:
                              "10px",

                            fontWeight:
                              "600",

                            fontSize:
                              "14px"

                          }}
                        >

                          {

                            emp.salary_paid
                              ? "Paid"
                              : "Pending"

                          }

                        </span>

                      </td>

                      <td>

                        {

                          emp.salary_paid

                          ?

                          <button
                            onClick={() =>
                              markAsPending(emp.id)
                            }

                            style={{

                              border: "none",

                              background: "#c2410c",

                              color: "white",

                              padding: "7px 14px",

                              borderRadius: "10px",

                              fontWeight: "600",

                              fontSize: "13px"

                            }}
                          >

                            Pending

                          </button>

                          :

                          <button
                            onClick={() =>
                              markAsPaid(emp.id)
                            }

                            style={{

                              border: "none",

                              background: "#16a34a",

                              color: "white",

                              padding: "8px 14px",

                              borderRadius: "10px",

                              fontWeight: "600",

                              fontSize: "13px"

                            }}
                          >

                            Mark Paid

                          </button>

                        }

                      </td>

                    </tr>

                  ))

                }

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </Layout>

  );

}

export default Disbursement;