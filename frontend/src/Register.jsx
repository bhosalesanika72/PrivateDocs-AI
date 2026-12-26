import { useState } from "react";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "./api";

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!name.trim() || !email.trim() || !password) {
      setMessage("Name, email and password are required.");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), password }),
      });

      const text = await response.text();
      let data;
      try { data = JSON.parse(text); } catch { data = { message: text }; }

      if (!response.ok) {
        throw new Error(data?.message || data?.error || text || "Registration failed.");
      }

      setMessage("Registration successful. Redirecting to login...");
      setTimeout(() => navigate("/login", { replace: true }), 900);
    } catch (error) {
      console.error("Registration error:", error);
      setMessage(error.message || "Unable to connect to the backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="logo-box"><ShieldCheck size={24} /></div>
        <p className="auth-brand">PrivateDocs AI</p>
        <p className="auth-subtitle">Your private document workspace</p>

        <h2>Create your account</h2>
        <p className="description">Create an account to securely manage your documents.</p>

        {message && <div className="message">{message}</div>}

        <form onSubmit={handleRegister}>
          <div className="input-group">
            <label htmlFor="register-name">Full name</label>
            <input id="register-name" value={name} placeholder="Your full name" onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </div>

          <div className="input-group">
            <label htmlFor="register-email">Email address</label>
            <input id="register-email" type="email" value={email} placeholder="you@example.com" onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          </div>

          <div className="input-group">
            <label htmlFor="register-password">Password</label>
            <div className="password-field">
              <input id="register-password" type={showPassword ? "text" : "password"} value={password} placeholder="Minimum 6 characters" onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
              <button type="button" className="password-toggle" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"}>
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="switch-text">
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </div>
    </div>
  );
}
