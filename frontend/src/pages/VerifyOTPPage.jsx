// pages/VerifyOTPPage.jsx

import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import API from '../services/api';

const VerifyOTPPage = () => {
    const { state } = useLocation();
    const navigate = useNavigate();

    const [otp, setOtp] = useState("");

    const verifyOTP = async () => {
        try {
            // Try block
            await API.post("/auth/verify-email", { email: state.email, otp: otp, });
            alert("Email Verified Successfully");
            navigate("/login");
        } catch (error) {
            // error block
            console.log("otp", otp)
            alert(error.response?.data?.message || "Verification Failed");
        }
    }
  return (
    <div className='container mt-4'>
        <h3>Verify Email OTP Page</h3>
        <div className='row'>
            <div className='col-xxl-8 col-xl-8 col-lg-7 col-md-6 col-sm-5 col-12'></div>
            <div className='col-xxl-4 col-xl-4 col-lg-5 col-md-6 col-sm-7 col-12'>
                <div className='form-group mb-3'>
                    <label>Enter OTP</label>
                    <input type='text' className="form-control mb-2" placeholder="Enter OTP" 
                        onChange={(e) => setOtp(e.target.value)}
                    />
                </div>
                <div className='form-group mb-3'>
                    <button className="btn btn-primary" onClick={verifyOTP}>Verify</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default VerifyOTPPage;