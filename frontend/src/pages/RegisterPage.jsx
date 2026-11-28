// pages/RegisterPage.jsx

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../services/api';

const RegisterPage = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: "", email: "", mobile: "", password:""
    });

    const register = async () => {
        try {
            // Try block
            await API.post("/auth/register", form);
            navigate("/verify-email", { state: {email: form.email }});
        } catch (error) {
            // Error block
            alert(error.response?.data?.message);
        }
    };

    return (
        <div className='container mt-4'>
            <h3>Register Page</h3>
            <div className='row'>
                <div className='col-xxl-8 col-xl-8 col-lg-7 col-md-6 col-sm-5 col-12'></div>
                <div className='col-xxl-4 col-xl-4 col-lg-5 col-md-6 col-sm-7 col-12'>
                    <div className='form-group mb-3'>
                        <label>Name</label>
                        <input className='form-control' type="text" placeholder="Name" 
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                    </div>

                    <div className='form-group mb-3'>
                        <label>Email</label>
                        <input className='form-control' type="email" placeholder='Email' 
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                    </div>

                    <div className='form-group mb-3'>
                        <label>Mobile</label>
                        <input className='form-control' placeholder="Mobile" 
                            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                        />
                    </div>

                    <div className='form-group mb-3'>
                        <label>Password</label>
                        <input className='form-control'  type="password" placeholder="Password" 
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                        />
                    </div>

                    <div className='form-group mb-3'>
                        <button className='btn btn-success' onClick={register}>Register</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RegisterPage