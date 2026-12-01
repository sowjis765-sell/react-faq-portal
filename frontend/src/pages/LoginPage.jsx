// pages/LoginPage.jsx

import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import API from "../services/api";

const LoginPage = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {
        try {
            // Try block
            const response = await API.post("/auth/login", {email, password});
            
            localStorage.setItem("token", response.data.token);

            localStorage.setItem("role", response.data.role);

            localStorage.setItem("name", response.data.name);

            if (response.data.role === "admin") {
                navigate("/admin");
            } else {
                navigate("/");
            }
        } catch (error) {
            // error block
            alert(error.response?.data?.message || "Login Failed");
        }
    };
    return (
        <div className='container-fluid bg-success bg-gradient bg-opacity-25'>
            <div className='row justify-content-center align-items-center'>
                <div className='col-xxl-4 col-xl-4 col-lg-5 col-md-6 col-sm-7 col-12 d-flex justify-content-center align-items-center' style={{ height: "90vh"}}>
                    <div className='card shadow p-5 border-0 w-100 bg-light'>
                        <h3 className='text-primary'>Login</h3>
                        <div className='form-group mb-3'>
                            <label>Email</label>
                            <input className='form-control' type="email" placeholder="Email" 
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className='form-group mb-3'>
                            <label>Password</label>
                            <input className='form-control' type="password" placeholder="Password" 
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <div className='mb-3'>
                            <button className='btn btn-primary' onClick={login}>Login</button>
                        </div>

                        <div className=''>
                            <Link to="/register">Create Account</Link>
                        </div>
                        
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LoginPage;