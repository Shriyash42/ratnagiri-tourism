
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Temporary demo login
    if (
      email === "admin@ratnagiritourism.com" &&
      password === "admin123"
    ) {
      navigate("/admin/dashboard");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleLogin}>

        <div style={styles.logo}>RT</div>

        <h1 style={styles.heading}>Ratnagiri Tourism</h1>
        <h2 style={styles.subheading}>Admin Portal</h2>

        <p style={styles.description}>
          Sign in to manage your tourism platform.
        </p>

        <label style={styles.label}>Email Address</label>

        <input
          style={styles.input}
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label style={styles.label}>Password</label>

        <input
          style={styles.input}
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button style={styles.button} type="submit">
          Sign In
        </button>

        <small style={styles.footer}>
          Authorized administrators only
        </small>

      </form>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f1f5f4",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
  },

  card: {
    width: "100%",
    maxWidth: "420px",
    background: "#ffffff",
    padding: "38px",
    borderRadius: "16px",
    boxShadow: "0 10px 35px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    gap: "13px",
  },

  logo: {
    width: "55px",
    height: "55px",
    borderRadius: "14px",
    background: "#087f8c",
    color: "#ffffff",
    display: "grid",
    placeItems: "center",
    fontSize: "21px",
    fontWeight: "bold",
  },

  heading: {
    fontSize: "25px",
    color: "#183b3d",
    margin: "8px 0 0",
  },

  subheading: {
    fontSize: "19px",
    color: "#087f8c",
    margin: "0",
  },

  description: {
    color: "#718080",
    fontSize: "14px",
    marginBottom: "12px",
  },

  label: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#344444",
  },

  input: {
    padding: "13px",
    border: "1px solid #d5dddd",
    borderRadius: "8px",
    fontSize: "15px",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
  },

  button: {
    padding: "14px",
    background: "#087f8c",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "10px",
  },

  footer: {
    textAlign: "center",
    color: "#899494",
    marginTop: "12px",
  },
};

export default AdminLogin;
