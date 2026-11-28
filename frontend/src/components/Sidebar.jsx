// Sidebar.jsx
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api';
import axios from 'axios';

const Sidebar = () => {
    const navigate = useNavigate();
    const [technologies, setTechnologies] = useState([]);

    const loadTechnologies = async () => {
        const response = await API.get("/technologies");
        // const response = await axios.get("http://localhost:5000/api/faq/technologies");
        setTechnologies(response.data);
    }

    useEffect(() => {
        loadTechnologies();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("name");

        navigate("/login", { replace: true });
    }

    const role = localStorage.getItem("role");

    return (
        <div>
            <h4>Sidebar</h4>
            <div className='d-flex flex-column' style={{ height: "83vh", overflow: "auto"}}>
                { role === "admin" && (
                    <Link to="/admin">Admin Dashboard</Link>
                )}
                
                {
                    technologies.map((technology) => (
                        <Link key={technology._id} to={`/faq/${technology.slug}`}>{technology.name}</Link>
                    ))
                }
                {/* <Link to="/faq/reactjs">React JS</Link>
                <Link to="/faq/redux">Redux JS</Link>
                <Link to="/faq/nodejs">Node JS</Link>
                <Link to="/faq/javascript">JavaScript</Link>
                <Link to="/faq/css">CSS</Link>
                <Link to="/faq/html">HTML</Link> */}
            </div>
            <div className='logout'>
                <button className='btn btn-danger' onClick={handleLogout}>Logout</button>
            </div>
        </div>
    )
}

export default Sidebar