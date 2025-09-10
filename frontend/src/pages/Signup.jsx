import React, { useState } from "react";
import { api } from "../api.js";

const Signup = ({ onSwitch, onSignedUp }) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { token } = await api.signup(email, password, name);
      onSignedUp(token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Create your account</h1>
      <form className="card" onSubmit={submit}>
        <div className="row">
          <input className="input" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        </div>
        <div className="row" style={{marginTop: 8}}>
          <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div className="row" style={{marginTop: 8}}>
          <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        {error && <p style={{color:"#fca5a5"}}>{error}</p>}
        <div className="row" style={{marginTop: 12}}>
          <button className="button" disabled={loading}>{loading ? "Creating..." : "Sign up"}</button>
          <button type="button" className="button secondary" onClick={onSwitch}>Have an account?</button>
        </div>
      </form>
    </div>
  );
};

export default Signup;
