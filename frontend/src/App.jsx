// App.js
import React from "react";
import { Route, Routes } from "react-router-dom";
import FAQPage from "./pages/FAQPage";
import MainLayout from "./components/layouts/MainLayout";
import HomePage from "./pages/HomePage";
import AdminPage from "./pages/AdminPage";
import 'bootstrap/dist/css/bootstrap.css';
import "./App.css";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import VerifyOTPPage from "./pages/VerifyOTPPage";
import ProtectedRoute from "./components/ProtectedRoute";
import LadingPage from "./pages/LadingPage";

function App() {
	return (
		<Routes>
			<Route path="/" element={<LadingPage />} />
			<Route path="/login" element={<LoginPage />} />
			<Route path="/register" element={<RegisterPage />} />
			<Route path="/verify-email" element={<VerifyOTPPage />} />
				<Route path="/" element={<MainLayout />}>
				<Route path="/home" element={<ProtectedRoute> <HomePage /></ProtectedRoute>} />
				<Route path="/admin" element={<ProtectedRoute role="admin"> <AdminPage /></ProtectedRoute>} />
				<Route path="/faq/:slug" element={<FAQPage />} />
			</Route>
		</Routes>
	)
}

export default App;