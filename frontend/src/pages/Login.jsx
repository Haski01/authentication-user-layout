import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post("/api/auth/login", form, { withCredentials: true });
      navigate("/dashboard");
    } catch (err) {
      setError(err?.response?.data?.message || "Error");
    }
  };

  return (
    <div style={{ maxWidth: 420 }}>
      <h2>Login</h2>

      {/* login form */}
      <form onSubmit={handleSubmit}>
        {/* mail field */}
        <div>
          <label>Email</label>
          <input
            placeholder="enter email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        {/* password field */}
        <div>
          <label>Password</label>
          <input
            placeholder="enter password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
          />
        </div>

        {/* sinup link (dont hv an account) */}
        <Link
          to="/signup"
          className="text-sm hover:underline hover:text-blue-600 mt-4 inline-block"
        >
          Don't have an account?
        </Link>
        <br />

        {/* login button */}
        <button type="submit">Login</button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </div>
  );
}
