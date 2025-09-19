import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [activeTab, setActiveTab] = useState("signin");
  const navigate = useNavigate();

  const handleLogin = () => {
    // Giả lập đăng nhập thành công
    navigate("/welcome");
  };

  return (
    <div style={styles.container}>
      <div style={styles.formContainer}>
        <div style={styles.logo}>⭐ Gradiator</div>
        <h2 style={styles.welcome}>Welcome Back Creative!</h2>
        <p style={styles.subtitle}>We Are Happy To See You Again</p>

        <div style={styles.tabContainer}>
          <button
            style={{
              ...styles.tabButton,
              ...(activeTab === "signin" ? styles.activeTab : {}),
            }}
            onClick={() => setActiveTab("signin")}
          >
            Sign In
          </button>
          <button
            style={{
              ...styles.tabButton,
              ...(activeTab === "signup" ? styles.activeTab : {}),
            }}
            onClick={() => {
              setActiveTab("signup");
              navigate("/register");
            }}
          >
            Sign Up
          </button>
        </div>

        <div style={styles.inputGroup}>
          <input type="email" placeholder="Enter your email" style={styles.input} />
        </div>
        <div style={styles.inputGroup}>
          <input type="password" placeholder="Enter your password" style={styles.input} />
        </div>

        <div style={styles.options}>
          <label style={styles.checkboxLabel}>
            <input type="checkbox" /> Remember me
          </label>
          <a href="/" style={styles.forgotLink}>
            Forgot Password?
          </a>
        </div>

        {/* Khi bấm sẽ điều hướng sang /welcome */}
        <button style={styles.loginButton} onClick={handleLogin}>
          Login
        </button>

        <div style={styles.divider}>
          <span style={styles.dividerLine}></span>
          <span style={styles.or}>OR</span>
          <span style={styles.dividerLine}></span>
        </div>

        <button style={styles.appleButton}> Log in with Apple</button>
        <button style={styles.googleButton}> Log in with Google</button>
      </div>

      <div style={styles.imageContainer}>
        <div style={styles.footer}>
          © 2025 Gradiator. All rights reserved.
        </div>
      </div>
    </div>
  );
};

// CSS in JS
const styles = {
  container: {
    display: "flex",
    width: "100%",
    height: "100vh",
    fontFamily: "Arial, sans-serif",
  },
  formContainer: {
    width: "50%",
    padding: "40px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderTopLeftRadius: "20px",
    borderBottomLeftRadius: "20px",
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "20px",
  },
  welcome: {
    fontSize: "22px",
    fontWeight: "bold",
  },
  subtitle: {
    color: "#777",
    marginBottom: "20px",
  },
  tabContainer: {
    display: "flex",
    border: "1px solid #ddd",
    borderRadius: "30px",
    overflow: "hidden",
    marginBottom: "20px",
  },
  tabButton: {
    flex: 1,
    padding: "10px 0",
    border: "none",
    background: "none",
    cursor: "pointer",
  },
  activeTab: {
    backgroundColor: "#2563eb",
    color: "#fff",
    borderRadius: "30px",
  },
  inputGroup: {
    position: "relative",
    marginBottom: "15px",
  },
  input: {
    width: "100%",
    padding: "12px 40px 12px 15px",
    border: "1px solid #ddd",
    borderRadius: "30px",
    outline: "none",
  },
  inputIcon: {
    position: "absolute",
    right: "15px",
    top: "50%",
    transform: "translateY(-50%)",
  },
  options: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    fontSize: "14px",
  },
  checkboxLabel: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
  },
  forgotLink: {
    color: "#2563eb",
    textDecoration: "none",
  },
  loginButton: {
    backgroundColor: "#2563eb",
    color: "#fff",
    padding: "12px",
    borderRadius: "30px",
    border: "none",
    width: "100%",
    marginBottom: "20px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  divider: {
    display: "flex",
    alignItems: "center",
    marginBottom: "20px",
  },
  dividerLine: {
    flex: 1,
    height: "1px",
    background: "#ddd",
  },
  or: {
    margin: "0 10px",
    color: "#777",
  },
  appleButton: {
    backgroundColor: "#000",
    color: "#fff",
    padding: "12px",
    borderRadius: "30px",
    border: "none",
    width: "100%",
    marginBottom: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  googleButton: {
    backgroundColor: "#fff",
    color: "#000",
    padding: "12px",
    borderRadius: "30px",
    border: "1px solid #ddd",
    width: "100%",
    cursor: "pointer",
    fontWeight: "bold",
  },
  imageContainer: {
    width: "50%",
    backgroundImage:
      "url('https://img.freepik.com/free-photo/abstract-blue-fluid-background_53876-101942.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    borderTopRightRadius: "20px",
    borderBottomRightRadius: "20px",
    position: "relative",
    color: "#fff",
    padding: "20px",
  },
  footer: {
    position: "absolute",
    bottom: "20px",
    left: "20px",
    right: "20px",
    fontSize: "12px",
    textAlign: "center",
    background: "rgba(0,0,0,0.3)",
    padding: "10px",
    borderRadius: "15px",
  },
};

export default LoginPage;
