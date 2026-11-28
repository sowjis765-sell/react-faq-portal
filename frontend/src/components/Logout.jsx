import { useNavigate } from "react-router-dom";

const logout = () => {
    const navigate = useNavigate();
    localStorage.clear();
    navigate("/login")
}