// FAQPage.jsx
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const FAQPage = () => {
	const { slug } = useParams();

	const [faqs, setFaqs] = useState([]);
	
	// console.log("FAQ PAGE Loading");
	// alert("FAQ Page")
	useEffect(() => {
		axios.get(`http://localhost:5000/api/faqs/${slug}`)
		.then((response) => {
			// console.log("API Response	", response.data)
			setFaqs(response.data);
		});
	}, [slug]);
	return (
		<div>
			{/* FAQPage */}
			<h2 className='text-end text-primary fs-5'>{slug.toUpperCase()}</h2>
			{faqs.map((faq) => (
				<div key={faq._id} className='pb-2'>
					{/* <h3 className='bg-warning text-danger px-2 py-1 fs-4 rounded-top mb-0'>{faq.question}</h3> */}
					<h3 className='bg-dark text-light px-2 py-1 fs-4 rounded-top mb-0'>{faq.question}</h3>
					{/* <p className='bg-light px-2 py-1 rounded-bottom'>{faq.answer}</p> */}
					<div dangerouslySetInnerHTML={{__html: faq.answer}}></div>
				</div>
			))}
		</div>
	)
}

export default FAQPage