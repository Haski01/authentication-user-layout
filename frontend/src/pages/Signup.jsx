import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const [inputs, setInputs] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("/api/auth/signup", inputs, {
        withCredentials: true,
      });
      // cookie token set by backend
      navigate("/dashboard");
    } catch (err) {
      setError(err?.response?.data?.message || "Error");
    }
  };

  return (
    <div style={{ maxWidth: 420 }}>
      <h2>Signup</h2>

      {/* signup form */}
      <form onSubmit={handleSubmit}>
        {/* fullName field */}
        <div>
          <label>Full name</label>
          <input
            placeholder="enter fullname"
            name="fullName"
            value={inputs.fullName}
            onChange={(e) => {
              setInputs({ ...inputs, fullName: e.target.value });
            }}
          />
        </div>

        {/* email field */}
        <div>
          <label>Email</label>
          <input
            placeholder="enter your email"
            name="email"
            value={inputs.email}
            onChange={(e) => {
              setInputs({ ...inputs, email: e.target.value });
            }}
          />
        </div>

        {/* password field */}
        <div>
          <label>Password</label>
          <input
            placeholder="enter password"
            name="password"
            type="password"
            value={inputs.password}
            onChange={(e) => {
              setInputs({ ...inputs, password: e.target.value });
            }}
          />
        </div>

        {/* signup link (already hv an account) */}
        <Link
          to="/login"
          className="text-sm hover:underline hover:text-blue-600 mt-4 inline-block"
        >
          Already have an account?
        </Link>

        <br />
        {/* signup button */}
        <button type="submit">Signup</button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </div>
  );
};

export default Signup;
