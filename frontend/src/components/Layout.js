import React, {
  useEffect,
  useState
} from "react";

import {
  Link,
  useLocation,
  useNavigate
} from "react-router-dom";

import {

  LayoutDashboard,

  Users,

  UserPlus,

  Receipt,

  MessageSquareWarning,

  BrainCircuit,

  Wallet,

  LogOut

} from "lucide-react";

function Layout({ children }) {

  const location = useLocation();

  const navigate = useNavigate();

  const [role, setRole] =
    useState("");

  useEffect(() => {

    const savedRole =
      localStorage.getItem("role");

    setRole(savedRole);

  }, []);

  /* LOGOUT */

  const logout = () => {

    localStorage.removeItem("user");

    localStorage.removeItem("role");

    navigate("/");

  };

  const today = new Date();

  const formattedDate =
    today.toLocaleDateString(
      "en-IN",
      {

        day: "numeric",

        month: "long",

        year: "numeric"

      }

    );

  /* ROLE BASED MENU */

  const menu =

    role === "Employee"

    ?

    [

      {
        name: "Salary Slip",
        path: "/salary-slip",
        icon: Receipt
      },

      {
        name: "Complaints",
        path: "/complaints",
        icon: MessageSquareWarning
      }

    ]

    :

    [

      {
        name: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard
      },

      {
        name: "Employees",
        path: "/employees",
        icon: Users
      },

      {
        name: "Add Faculty",
        path: "/add",
        icon: UserPlus
      },

      {
        name: "Salary Slip",
        path: "/salary-slip",
        icon: Receipt
      },

      {
        name: "Disbursement",
        path: "/disbursement",
        icon: Wallet
      },

      {
        name: "Complaints",
        path: "/complaints",
        icon: MessageSquareWarning
      },

      {
        name: "AI Insights",
        path: "/ai-insights",
        icon: BrainCircuit
      }

    ];

  return (

    <div
      style={{
        display: "flex"
      }}
    >

      {/* SIDEBAR */}

      <div
        className="sidebar-print-hide"
        style={{
          width: "270px",

          minWidth: "270px",

          maxWidth: "270px",

          minHeight: "100vh",

          background:
            "linear-gradient(180deg,#0f172a,#111827)",

          color: "white",

          padding: "24px",

          position: "fixed",

          left: 0,

          top: 0
        }}
      >

        {/* LOGO */}

        <div
          style={{
            marginBottom: "40px"
          }}
        >

          <h2
            style={{
              fontWeight: "800",

              lineHeight: "1.1",

              marginBottom: "8px"
            }}
          >

            Payroll

            <br />

            Management

            <br />

            System

          </h2>

        </div>

        {/* MENU */}

        <div
          style={{
            display: "flex",

            flexDirection: "column",

            gap: "10px"
          }}
        >

          {

            menu.map((item) => {

              const active =
                location.pathname === item.path;

              return (

                <Link
                  key={item.path}
                  to={item.path}
                  style={{
                    display: "flex",

                    alignItems: "center",

                    gap: "12px",

                    padding: "14px 18px",

                    borderRadius: "16px",

                    textDecoration: "none",

                    color: active
                      ? "#0f172a"
                      : "white",

                    background: active
                      ?

                      "linear-gradient(135deg,#facc15,#fbbf24)"

                      :

                      "transparent",

                    fontWeight: "600",

                    letterSpacing: "0.2px",

                    boxShadow: active
                      ?

                      "0 8px 20px rgba(250,204,21,0.25)"

                      :

                      "none",

                    transition:
                      "all 0.25s ease"
                  }}

                  onMouseEnter={(e) => {

                    if (!active) {

                      e.currentTarget.style.background =
                        "rgba(255,255,255,0.08)";

                      e.currentTarget.style.transform =
                        "translateX(4px)";

                    }

                  }}

                  onMouseLeave={(e) => {

                    if (!active) {

                      e.currentTarget.style.background =
                        "transparent";

                      e.currentTarget.style.transform =
                        "translateX(0px)";

                    }

                  }}
                >

                  <item.icon size={20} />

                  {item.name}

                </Link>

              );

            })

          }

        </div>

      </div>

      {/* MAIN */}

      <div
        style={{
          marginLeft: "270px",

          width: "calc(100% - 270px)",

          minHeight: "100vh",

          background: "#f1f5f9",

          padding: "24px"
        }}
      >

        {/* TOPBAR */}

        <div
          style={{
            display: "flex",

            justifyContent:
              "space-between",

            alignItems: "center",

            marginBottom: "24px",

            background: "white",

            padding: "24px",

            borderRadius: "20px",

            boxShadow:
              "0 4px 20px rgba(0,0,0,0.04)"
          }}
        >

          <div>

            <h5
              style={{
                margin: 0,

                fontWeight: "700"
              }}
            >

              Welcome back, {role}

            </h5>

            <p
              style={{
                margin: 0,

                color: "#64748b"
              }}
            >

              {formattedDate}

            </p>

          </div>

          <button
            className="btn btn-danger"
            onClick={logout}
            style={{
              display: "flex",

              alignItems: "center",

              gap: "8px"
            }}
          >

            <LogOut size={18} />

            Logout

          </button>

        </div>

        {children}

      </div>

    </div>

  );

}

export default Layout;