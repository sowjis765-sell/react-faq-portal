// AdminPage.jsx
import axios from 'axios';
import { useEffect, useState } from 'react';
import API from '../services/api';
import UserGrid from '../components/UserGrid';
import APIUser from '../services/userService';
import ReactQuill from 'react-quill-new';
import "react-quill-new/dist/quill.snow.css";

const AdminPage = () => {
	const [users, setUsers] = useState([]);
	const [technologies, setTechnologies] = useState([]);
	const [technologyId, setTechnologyId] = useState("");

	const [question, setQuestion] = useState("");
	const [answer, setAnswer] = useState("");

	const [name, setName] = useState("");
	const [slug, setSlug] = useState("");

	const getUsers = async () => {
		try {
			const response = await APIUser.get("/users");
			setUsers(response.data);
			console.log("Users fetched:", response.data);
		} catch (error) {
			alert("Error fetching users");
			console.error("Error fetching users:", error);
		}
	}
	
	const getTechnologies = async () => {
		const response = await API.get("/technologies");
		setTechnologies(response.data);
		if (response.data.length > 0) {
			setTechnologyId(response.data[0]._id);
		}
	};

	useEffect(() => {
		getUsers();
		getTechnologies();
	}, []);

	const saveFAQ = async () => {
		const payload = { technologyId, question, answer };
		// save
		await axios.post("http://localhost:5000/api/faqs", payload);
		alert("FAQ Add");
		setQuestion("");
		setAnswer("");
	}

	const saveTechnology = async () => {
		await axios.post("http://localhost:5000/api/technologies", {name, slug});
		getTechnologies();
		setName("");
		setSlug("");
	}

	return (
		<div className=''>
			<h2>Admin Page</h2>
			<div className='row'>
				<div className='col-xxl-6 col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12 mb-3'>
					<div className='card shadow border-0 p-4'>
						<div className='card-title text-primary'>
							Add New FAQ
						</div>
						<div className='pb-3'>
							<div><label className="fw-semibold">Techology</label></div>
							<select className='form-select' value={technologyId} 
								onChange={(e) => {setTechnologyId(e.target.value);
									//  alert(e.target.value);

								}}>
								{technologies.map((tech) => (
									<option key={tech._id} value={tech._id}>{tech.name}</option>
								))}
							</select>
						</div>
						
						<div className='pb-3'>
							<div><label className="fw-semibold">Question</label></div>
							<input className='form-control' placeholder='Question' 
							onChange={(e) => setQuestion(e.target.value)} />
						</div>

						<div className='pb-3'>
							<div><label className="fw-semibold">Answer</label></div>
							{/* <textarea className='form-control' placeholder='Answer' 
							onChange={(e) => setAnswer(e.target.value)} /> */}
							<ReactQuill theme="snow" value={answer} onChange={setAnswer}></ReactQuill>

						</div>

						<div className=''>
							<button className='btn btn-primary' onClick={saveFAQ}>Save FAQ</button>
						</div>
					</div>
				</div>
				<div className='col-xxl-4 col-xl-4 col-lg-6 col-md-12 col-sm-12 col-12'>
					<div className='card shadow border-0 p-4'>
						<h2>Add New Technology</h2>
						<div className='pb-3'>
							<label className="fw-semibold">Technology Name</label>
							<input type="text" placeholder='Technology Name' value={name} className='form-control'
								onChange={(e) => setName(e.target.value)}
							/>
						</div>
						<div className='pb-3'>
							<label className="fw-semibold">Technology Slug</label>
							<input type="text" placeholder='Technology Slug' value={slug} className='form-control'
								onChange={(e) => setSlug(e.target.value)}
							/>
						</div>
						<div>
							<button className='btn btn-primary' onClick={saveTechnology}>Save Technology</button>
						</div>
					</div>
				</div>
			</div>

			<div className='mt-5'>
				<h2>Existing Technologies</h2>
				<ul className='list-group'>
					{technologies.map((tech) => (
						<li key={tech._id} className='list-group-item d-flex justify-content-between align-items-center'>
							{tech.name} ({tech.slug})
							<span className='badge bg-primary rounded-pill'>{tech._id}</span>
						</li>
					))}
				</ul>
			</div>

			<div className='mt-5'>
				<h2>Users</h2>
				<UserGrid users={users} getUsers={getUsers} />
			</div>
			{/* <input placeholder='Technology Id' onChange={(e) => setTechnologyId(e.target.value)} /> */}
		</div>
	)
}

export default AdminPage;