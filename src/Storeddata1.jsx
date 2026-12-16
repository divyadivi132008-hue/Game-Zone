import React, { useState } from 'react';
import Reactrouter from './Reactrouter';
import './Storeddata1.css';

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
            transform: "translateX(-200px)"
        },
        heading: {
            color: "#FFD166"
        },
        input: {
            padding: "10px 50px",
            margin: "10px",
            borderRadius: "5px",
            border: "1px solid gray"
        },
        button: {
            backgroundColor: "#D85B78",
            color: "lavender",
            padding: "8px 15px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
        }
    };

    //==============
    // REGISTER
    //==============
    const register = () => {
        if (name === "" || email === "" || password === "") {
            alert("please fill all fields");
            return;
        }
        const user = {
            name: name,
            email: email,
            password: password
        };
        localStorage.setItem("user", JSON.stringify(user));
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
        const storedData = localStorage.getItem("user");
        if (storedData === null) {
            alert("Please register first");
            setPg("register");
            return;
        }
        const user = JSON.parse(storedData);

        if (
            loginemail === user.email &&
            loginpassword === user.password
        ) {
            alert("Login Successfull");
            setPg("home");
        } else {
            alert("Invalid email or password");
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
                        placeholder="Enter Email"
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
                        placeholder="Enter Email"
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
}

export default Storeddata1;