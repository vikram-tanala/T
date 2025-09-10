import React, { useState } from "react";
import { api } from "../api.js";

const Login = ({ onSwitch, onLoggedIn }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { token } = await api.login(email, password);
      onLoggedIn(token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Welcome back</h1>
      <form className="card" onSubmit={submit}>
        <div className="row">
          <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div className="row" style={{marginTop: 8}}>
          <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        {error && <p style={{color:"#fca5a5"}}>{error}</p>}
        <div className="row" style={{marginTop: 12}}>
          <button className="button" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
          <button type="button" className="button secondary" onClick={onSwitch}>Create account</button>
        </div>
      </form>
    </div>
  );
};

export default Login;
