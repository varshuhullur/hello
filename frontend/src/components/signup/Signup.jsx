import { useState } from "react";
import axios from "axios";
import "./Signup.css";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Validation
  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter valid email";
    }

    if (!formData.mobile) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^[0-9]{10}$/.test(formData.mobile)) {
      newErrors.mobile = "Mobile must be 10 digits";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  // Submit
  const handleSignup = async (e) => {
    e.preventDefault();
    setSuccessMsg("");

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        setLoading(true);

        const res = await axios.post(
          "http://localhost:5000/user/signup",
          formData
        );

        console.log(res.data);
        setSuccessMsg("Signup successful!");

        // Clear form
        setFormData({
          name: "",
          email: "",
          mobile: "",
          password: "",
        });

      } catch (error) {
        console.log(error)
        setErrors({ api: "Signup failed. Try again." });
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="signup-wrapper">
      <form className="signup-box" onSubmit={handleSignup}>
        <h2 className="signup-heading">Create Account</h2>

        {/* Name */}
        <div className="signup-field">
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            className="signup-input-field"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && (
            <p className="signup-error-msg">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div className="signup-field">
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            className="signup-input-field"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && (
            <p className="signup-error-msg">{errors.email}</p>
          )}
        </div>

        <div className="signup-field">
          <input
            type="text"
            name="mobile"
            placeholder="Enter Mobile"
            className="signup-input-field"
            value={formData.mobile}
            onChange={handleChange}
          />
          {errors.mobile && (
            <p className="signup-error-msg">{errors.mobile}</p>
          )}
        </div>

        {/* Password */}
        <div className="signup-field">
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            className="signup-input-field"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && (
            <p className="signup-error-msg">{errors.password}</p>
          )}
        </div>

        {errors.api && (
          <p className="signup-error-msg">{errors.api}</p>
        )}

        <button
          type="submit"
          className="signup-submit-btn"
          disabled={loading}
        >
          {loading ? "Signing up..." : "Signup"}
        </button>

        {successMsg && (
          <p className="signup-success-msg">{successMsg}</p>
        )}
      </form>
    </div>
  );
}

export default Signup;