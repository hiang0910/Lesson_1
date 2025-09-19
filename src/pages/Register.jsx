import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const [activeTab, setActiveTab] = useState("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    if (!name || !email || !password || !confirmPassword) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Mật khẩu xác nhận không khớp!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const exist = users.find((u) => u.email === email);

    if (exist) {
      alert("Email đã tồn tại, vui lòng đăng nhập!");
      navigate("/login");
      return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Đăng ký thành công! Hãy đăng nhập.");
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      {/* Form bên trái */}
      <div style={styles.formContainer}>
        <div style={styles.logo}>⭐ Gradiator</div>
        <h2 style={styles.welcome}>Join Us Today!</h2>
        <p style={styles.subtitle}>Create your account to get started</p>

        {/* Tabs */}
        <div style={styles.tabContainer}>
          <button
            style={{
              ...styles.tabButton,
              ...(activeTab === "signin" ? styles.activeTab : {}),
            }}
            onClick={() => navigate("/login")}
          >
            Sign In
          </button>
          <button
            style={{
              ...styles.tabButton,
              ...(activeTab === "signup" ? styles.activeTab : {}),
            }}
            onClick={() => setActiveTab("signup")}
          >
            Sign Up
          </button>
        </div>

        {/* Input fields */}
        <div style={styles.inputGroup}>
          <input
            type="text"
            placeholder="Enter your name"
            style={styles.input}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div style={styles.inputGroup}>
          <input
            type="email"
            placeholder="Enter your email"
            style={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div style={styles.inputGroup}>
          <input
            type="password"
            placeholder="Enter your password"
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div style={styles.inputGroup}>
          <input
            type="password"
            placeholder="Confirm your password"
            style={styles.input}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        {/* Submit */}
        <button style={styles.loginButton} onClick={handleRegister}>
          Sign Up
        </button>

        {/* Divider */}
        <div style={styles.divider}>
          <span style={styles.dividerLine}></span>
          <span style={styles.or}>OR</span>
          <span style={styles.dividerLine}></span>
        </div>

        {/* Social buttons */}
        <button style={styles.appleButton}> Sign up with Apple</button>
        <button style={styles.googleButton}> Sign up with Google</button>
      </div>

      {/* Background bên phải */}
      <div style={styles.imageContainer}>
        <div style={styles.footer}>© 2025 Gradiator. All rights reserved.</div>
      </div>
    </div>
  );
};

// CSS giữ giống LoginPage
const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
  },
  formContainer: {
    flex: 1,
    padding: "40px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  logo: { fontSize: "24px", fontWeight: "bold", marginBottom: "20px" },
  welcome: { fontSize: "20px", fontWeight: "bold" },
  subtitle: { fontSize: "14px", color: "#666", marginBottom: "20px" },
  tabContainer: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  tabButton: {
    flex: 1,
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "20px",
    background: "transparent",
    cursor: "pointer",
  },
  activeTab: {
    background: "#0066ff",
    color: "#fff",
    border: "none",
  },
  inputGroup: { marginBottom: "15px" },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "20px",
    border: "1px solid #ddd",
  },
  loginButton: {
    width: "100%",
    padding: "12px",
    background: "#0066ff",
    color: "#fff",
    border: "none",
    borderRadius: "20px",
    cursor: "pointer",
    marginBottom: "20px",
  },
  divider: {
    display: "flex",
    alignItems: "center",
    margin: "20px 0",
  },
  dividerLine: {
    flex: 1,
    height: "1px",
    background: "#ddd",
  },
  or: { margin: "0 10px", color: "#999" },
  appleButton: {
    width: "100%",
    padding: "12px",
    background: "#000",
    color: "#fff",
    borderRadius: "20px",
    marginBottom: "10px",
    cursor: "pointer",
  },
  googleButton: {
    width: "100%",
    padding: "12px",
    background: "#fff",
    border: "1px solid #ddd",
    borderRadius: "20px",
    cursor: "pointer",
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
  footer: { opacity: 0.7 },
};

export default RegisterPage;
