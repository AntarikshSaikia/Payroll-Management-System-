import React, {
  useEffect,
  useState
} from "react";

import Layout from "../components/Layout";

import {

  MessageSquareWarning,

  Clock3,

  CheckCircle2,

  Plus,

  Trash2

} from "lucide-react";

function Complaints() {

  const role =
    localStorage.getItem("role");

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  const [complaints,
    setComplaints] =
    useState([]);

  const [newComplaint,
    setNewComplaint] =
    useState("");

  /* LOAD */

  const loadComplaints = () => {

    const stored =
      JSON.parse(

        localStorage.getItem(
          "complaints"
        )

      ) || [];

    setComplaints(stored);

  };

  useEffect(() => {

    loadComplaints();

  }, []);

  /* SUBMIT */

  const submitComplaint = () => {

    if (!newComplaint.trim())
      return;

    const existing =
      JSON.parse(

        localStorage.getItem(
          "complaints"
        )

      ) || [];

    const updated = [

      ...existing,

      {

        id:
          "CMP" +

          (existing.length + 1),

        employee:
          user.username,

        complaint:
          newComplaint,

        status: "Pending"

      }

    ];

    localStorage.setItem(

      "complaints",

      JSON.stringify(updated)

    );

    setComplaints(updated);

    setNewComplaint("");

  };

  /* RESOLVE */

  const resolveComplaint = (id) => {

    const updated =
      complaints.map((item) =>

        item.id === id

          ?

          {

            ...item,

            status:
              "Resolved"

          }

          :

          item

      );

    localStorage.setItem(

      "complaints",

      JSON.stringify(updated)

    );

    setComplaints(updated);

  };

  /* DELETE */

  const deleteComplaint = (id) => {

    const updated =
      complaints.filter(

        (item) =>
          item.id !== id

      );

    localStorage.setItem(

      "complaints",

      JSON.stringify(updated)

    );

    setComplaints(updated);

  };

  const pending =
    complaints.filter(

      (c) =>
        c.status === "Pending"

    ).length;

  const resolved =
    complaints.filter(

      (c) =>
        c.status === "Resolved"

    ).length;

  return (

    <Layout>

      {/* HEADER */}

      <div className="mb-4">

  <h1
    style={{

      fontSize: "38px",

      fontWeight: "600",

      color: "#111827",

      marginBottom: "6px"

    }}
  >

    Complaints

  </h1>

  <p
    style={{

      color: "#64748b",

      fontSize: "16px",

      margin: 0

    }}
  >

    Complaint management and employee issues

  </p>

</div>
      {/* EMPLOYEE FORM */}

      {

        role === "Employee" && (

          <div
            className="card p-4 mb-4"
          >

            <h4
              className="mb-3"
            >

              Raise Complaint

            </h4>

            <textarea
              className="form-control mb-3"
              rows="4"
              placeholder="Write your complaint..."
              value={newComplaint}
              onChange={(e) =>

                setNewComplaint(
                  e.target.value
                )

              }
              style={{
                borderRadius:
                  "16px"
              }}
            />

            <button
              className="btn btn-warning"
              onClick={
                submitComplaint
              }
              style={{
                borderRadius:
                  "14px",

                padding:
                  "10px 24px",

                fontWeight:
                  "600"
              }}
            >

              <Plus
                size={18}
              />

              {" "}Submit Complaint

            </button>

          </div>

        )

      }

      {/* STATS */}

      <div className="row mb-4">

        <div className="col-md-4 mb-3">

          <div className="card p-4">

            <div
              className="d-flex justify-content-between align-items-center"
            >

              <div>

                <p>

                  Pending

                </p>

                <h2>

                  {pending}

                </h2>

              </div>

              <Clock3
                size={32}
                color="#f59e0b"
              />

            </div>

          </div>

        </div>

        <div className="col-md-4 mb-3">

          <div className="card p-4">

            <div
              className="d-flex justify-content-between align-items-center"
            >

              <div>

                <p>

                  Resolved

                </p>

                <h2>

                  {resolved}

                </h2>

              </div>

              <CheckCircle2
                size={32}
                color="#10b981"
              />

            </div>

          </div>

        </div>

        <div className="col-md-4 mb-3">

          <div className="card p-4">

            <div
              className="d-flex justify-content-between align-items-center"
            >

              <div>

                <p>

                  Total

                </p>

                <h2>

                  {
                    complaints.length
                  }

                </h2>

              </div>

              <MessageSquareWarning
                size={32}
                color="#6366f1"
              />

            </div>

          </div>

        </div>

      </div>

      {/* TABLE */}

      <div className="card p-4">

        <h4
          className="mb-4"
        >

          Complaint Records

        </h4>

        <div className="table-responsive">

          <table className="table">

            <thead>

              <tr>

                <th>ID</th>

                <th>Employee</th>

                <th>Complaint</th>

                <th>Status</th>

                {

                  role === "Admin"

                  &&

                  <th>

                    Actions

                  </th>

                }

              </tr>

            </thead>

            <tbody>

              {

                complaints.length > 0

                ?

                complaints.map(
                  (item) => (

                  <tr
                    key={item.id}
                  >

                    <td>

                      {item.id}

                    </td>

                    <td>

                      {
                        item.employee
                      }

                    </td>

                    <td>

                      {
                        item.complaint
                      }

                    </td>

                    <td>

                      <span
                        className={`badge ${
                          item.status ===
                          "Resolved"

                            ?

                            "bg-success"

                            :

                            "bg-warning text-dark"
                        }`}
                      >

                        {
                          item.status
                        }

                      </span>

                    </td>

                    {

                      role === "Admin"

                      &&

                      <td>

                        <div
                          style={{
                            display:
                              "flex",

                            gap: "8px"
                          }}
                        >

                          {

                            item.status !==
                            "Resolved"

                            &&

                            <button
                              className="btn btn-success btn-sm"
                              onClick={() =>

                                resolveComplaint(
                                  item.id
                                )

                              }
                            >

                              Resolve

                            </button>

                          }

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>

                              deleteComplaint(
                                item.id
                              )

                            }
                          >

                            <Trash2
                              size={15}
                            />

                          </button>

                        </div>

                      </td>

                    }

                  </tr>

                ))

                :

                <tr>

                  <td
                    colSpan="5"
                    className="text-center"
                  >

                    No complaints found

                  </td>

                </tr>

              }

            </tbody>

          </table>

        </div>

      </div>

    </Layout>

  );

}

export default Complaints;