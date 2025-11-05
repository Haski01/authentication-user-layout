import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("/api/auth/me")
      .then((res) => {
        setUser(res.data.user);
      })
      .catch((err) => console.log(err));
  }, [navigate]);

  // logout handler
  const handleLogout = () => {
    axios
      .post("/api/auth/logout")
      .then(() => {
        navigate("/login"); // redirect to login page
      })
      .catch((err) => console.log(err));
  };

  if (user === null) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "30px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 style={{ fontSize: "28px" }}>👋 Welcome, {user.fullName}!</h1>

        <button
          onClick={handleLogout}
          style={{
            padding: "8px 14px",
            border: "none",
            borderRadius: "8px",
            backgroundColor: "#ff4d4d",
            color: "white",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      <div
        style={{
          marginTop: "20px",
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "12px",
          maxWidth: "400px",
        }}
      >
        <p>
          <strong>User ID:</strong> {user._id}
        </p>
        <p>
          <strong>Full Name:</strong> {user.fullName}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
