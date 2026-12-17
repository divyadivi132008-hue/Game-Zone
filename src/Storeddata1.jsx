import React, { useState } from "react";
import Reactrouter from "./Reactrouter";
import "./Storeddata1.css";

function isValidGmail(value) {
  const normalized = String(value || "").trim().toLowerCase();
  return /^[a-z0-9._%+-]+@gmail\.com$/.test(normalized);
}

function Storeddata1() {
  const [pg, setPg] = useState("register");

  // Register state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Login state
  const [loginemail, setLoginEmail] = useState("");
  const [loginpassword, setLoginPassword] = useState("");

  const Style = {
    container: {
      textAlign: "center",
      margin: "100px auto",
      padding: "30px",
      width: "350px",
      transform: "translateX(-200px)",
    },
    heading: {
      color: "#FFD166",
    },
    input: {
      padding: "10px 50px",
      margin: "10px",
      borderRadius: "5px",
      border: "1px solid gray",
    },
    button: {
      backgroundColor: "#D85B78",
      color: "lavender",
      padding: "8px 15px",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
    },
  };

  const setActiveSession = (userObj) => {
    try {
      localStorage.setItem("user", JSON.stringify(userObj));
      localStorage.setItem("gz_active_user", userObj.email.trim().toLowerCase());
      window.dispatchEvent(new Event("gz:auth-change"));
    } catch {
      // ignore storage errors
    }
  };

  //==============
  // REGISTER
  //==============
  const register = () => {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (cleanName === "" || cleanEmail === "" || password.trim() === "") {
      alert("please fill all fields");
      return;
    }

    if (!isValidGmail(cleanEmail)) {
      alert("Please enter a valid Gmail address (@gmail.com) to register");
      return;
    }

    const user = {
      name: cleanName,
      email: cleanEmail,
      password: password,
    };
    setActiveSession(user);
    alert("Registration Successfull");

    setName("");
    setEmail("");
    setPassword("");
    setPg("home");
  };

  //===========
  // LOGIN
  //===========
  const login = () => {
    const cleanLoginEmail = loginemail.trim().toLowerCase();

    if (!isValidGmail(cleanLoginEmail)) {
      alert("Login is allowed only with a valid Gmail address (@gmail.com)");
      return;
    }

    const storedData = localStorage.getItem("user");
    if (storedData === null) {
      alert("Please register first");
      setPg("register");
      return;
    }

    let user;
    try {
      user = JSON.parse(storedData);
    } catch {
      alert("Stored account data is invalid. Please register again.");
      setPg("register");
      return;
    }

    const storedEmail = String(user?.email || "").trim().toLowerCase();
    if (!isValidGmail(storedEmail)) {
      alert("Registered account must use a @gmail.com address. Please register again.");
      setPg("register");
      return;
    }

    if (cleanLoginEmail === storedEmail && loginpassword === user.password) {
      setActiveSession(user);
      alert("Login Successfull");
      setPg("home");
    } else {
      alert("Invalid Gmail or password");
    }
  };

  //================
  // Registered Page
  //================
  if (pg === "register") {
    return (
      <div className="auth-page" key="register-page">
        <div className="bg-image-layer" aria-hidden="true"></div>
        <div className="bg-glow-layer" aria-hidden="true"></div>

        <div className="flower-layer" aria-hidden="true">
          <span className="petal p1">❀</span>
          <span className="petal p2">✿</span>
          <span className="petal p3">❀</span>
          <span className="petal p4">✿</span>
          <span className="petal p5">❀</span>
        </div>

        <div className="auth-form-container" style={Style.container}>
          <h1 className="stagger-item stagger-1" style={Style.heading}>
            Register
          </h1>

          <input
            className="zoom-box stagger-item stagger-2"
            style={Style.input}
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <br /> <br />

          <input
            className="zoom-box stagger-item stagger-3"
            style={Style.input}
            type="email"
            placeholder="Enter Gmail (@gmail.com)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <br /> <br />

          <input
            className="zoom-box stagger-item stagger-4"
            style={Style.input}
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <br /> <br />

          <button
            type="button"
            className="zoom-btn stagger-item stagger-5"
            onClick={register}
            style={Style.button}
          >
            Register
          </button>
          <br /> <br />

          <div className="stagger-item stagger-6">
            <p style={{ color: "yellow" }}>Already Registered?</p>
            <button
              type="button"
              className="zoom-btn"
              onClick={() => setPg("login")}
              style={Style.button}
            >
              Go to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  //=============
  // Login Page
  //=============
  if (pg === "login") {
    return (
      <div className="auth-page" key="login-page">
        <div className="bg-image-layer" aria-hidden="true"></div>
        <div className="bg-glow-layer" aria-hidden="true"></div>

        <div className="flower-layer" aria-hidden="true">
          <span className="petal p1">❀</span>
          <span className="petal p2">✿</span>
          <span className="petal p3">❀</span>
          <span className="petal p4">✿</span>
          <span className="petal p5">❀</span>
        </div>

        <div className="auth-form-container" style={Style.container}>
          <h1 className="stagger-item stagger-1" style={Style.heading}>
            Login
          </h1>

          <input
            className="zoom-box stagger-item stagger-2"
            style={Style.input}
            type="email"
            placeholder="Enter Gmail (@gmail.com)"
            value={loginemail}
            onChange={(e) => setLoginEmail(e.target.value)}
          />
          <br /> <br />

          <input
            className="zoom-box stagger-item stagger-3"
            style={Style.input}
            type="password"
            placeholder="Enter Password"
            value={loginpassword}
            onChange={(e) => setLoginPassword(e.target.value)}
          />
          <br /> <br />

          <button
            type="button"
            className="zoom-btn stagger-item stagger-4"
            onClick={login}
            style={Style.button}
          >
            Login
          </button>
          <br /> <br />

          <button
            type="button"
            className="zoom-btn stagger-item stagger-5"
            onClick={() => setPg("register")}
            style={Style.button}
          >
            New User?Register
          </button>
        </div>
      </div>
    );
  }

  //=============
  // Home Page
  //=============
  if (pg === "home") {
    return <Reactrouter />;
  }

  return null;
}

export default Storeddata1;
