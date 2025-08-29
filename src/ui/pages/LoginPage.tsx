import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import "../styles/LoginPage.css";

// Import images
import logo from "../../assets/images/logo.png";
import leftPic from "../../assets/images/left-pic.png";
import lockFrame from "../../assets/images/lock-frame.png";
import frame from "../../assets/images/Frame.png";
import editableLine from "../../assets/images/Editable-line.png";

// ✅ Validation schema with Yup
const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().min(4, "Too Short!").required("Password is required"),
});

const LoginPage: React.FC = () => {
  return (
    <div className="login-container">
      {/* Left Section */}
      <div className="login-left">
        <div className="left-content">
          <h3 className="welcome-text">Welcome to Ses Claims</h3>
          <h1 className="main-title">
            ONE PLATFORM <br /> MANY ROLES
          </h1>
          <p className="roles-text">
            Manager, Handlers, Finance, <br />
            Additional Approver & Investigators. <br />
            Collaborate effortlessly to resolve claims.
          </p>

          {/* Illustration at bottom */}
          <div className="illustration-wrapper">
            <img src={leftPic} alt="Illustration" className="illustration" />
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="login-right">
        <div className="login-box">
          {/* Logo */}
          <div className="logo-wrapper">
            <img src={logo} alt="Company Logo" className="logo" />
          </div>

          {/* ✅ Formik Form */}
          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={LoginSchema}
            onSubmit={(values) => {
              console.log("Login clicked", values);
              // Call your auth service here
            }}
          >
            {({ isSubmitting }) => (
              <Form>
  {/* Email */}
  <label htmlFor="email">Email</label>
  <div className="input-email">
    <img src={frame} alt="" className="mail-icon" />
    <Field
      type="email"
      name="email"
      placeholder="Email Address"
    />
  </div>
  <ErrorMessage
    name="email"
    component="div"
    className="error"
  />

  {/* Password */}
  <label htmlFor="password">Password</label>
  <div className="input-password">
    <img src={lockFrame} alt="" className="password-icon" />
    <img src={editableLine} alt="" className="password-hide" />
    <Field
      type="password"
      name="password"
      placeholder="Password"
    />
  </div>
  <ErrorMessage
    name="password"
    component="div"
    className="error"
  />

  <h3 className="forgot-text">
    Forgot your password? Contact Administrator
  </h3>

  {/* Button */}
  <button
    type="submit"
    className="login-btn"
    disabled={isSubmitting}
  >
    {isSubmitting ? "Signing In..." : "Sign In Securely"}
  </button>
</Form>

            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
