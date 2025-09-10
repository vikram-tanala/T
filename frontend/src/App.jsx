import React, { useEffect, useState } from "react";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Main from "./pages/Main.jsx";

const App = () => {
  const [view, setView] = useState("login");
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    if (token) setView("main");
  }, [token]);

  const onLoggedIn = (t) => {
    localStorage.setItem("token", t);
    setToken(t);
    setView("main");
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setView("login");
  };

  return (
    <div className="container">
      {view === "login" && <Login onSwitch={() => setView("signup")} onLoggedIn={onLoggedIn} />}
      {view === "signup" && <Signup onSwitch={() => setView("login")} onSignedUp={onLoggedIn} />}
      {view === "main" && <Main token={token} onLogout={logout} />}
    </div>
  );
};

export default App;
