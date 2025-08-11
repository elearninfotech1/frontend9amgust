import React, { useState } from "react";
import adminStyles from "./adminStyles.module.css";
import axios from "axios";
import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { Store } from "../App";
const Admin = () => {
  const [token, setToken] = useContext(Store);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const clearData = () => {
    setEmail("");
    setPassword("");
  };

  const submitHandler = (e) => {
    e.preventDefault();
    axios
      .post(`http://localhost:4000/login`, { email, password })
      .then((res) => {
        setToken(res.data.token);
      })
      .catch((err) => {
        alert("Login failed. Please check your credentials.");
      });
  };

  if (token) {
    navigate("/admindashboard");
  }
  return (
    <main className={adminStyles.adminMain}>
      <section className={adminStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1>Admin Login</h1>
            </div>
          </div>
        </div>
      </section>
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-4 mx-auto">
              <div className={adminStyles.bx_shadow}>
                <form onSubmit={submitHandler}>
                  <div className="mb-4">
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Username"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="mb-4">
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <div>
                    <input
                      type="button"
                      value="Cancel"
                      className="btn btn-danger me-2"
                      onClick={clearData}
                    />
                    <input
                      type="submit"
                      value="Login"
                      className="btn btn-success"
                    />
                  </div>
                </form>

                <div className={`mt-3 ${adminStyles.adminLink}`}>
                  <span>
                    <NavLink to="/forgotpassword">Forgot Password?</NavLink>
                  </span>
                  <span className={`float-end ${adminStyles.adminLink}`}>
                    <NavLink to="/register">Create a new account !</NavLink>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Admin;
