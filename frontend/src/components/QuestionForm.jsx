// src/components.QuestionForm.jsx

import React, { useState } from "react";

const QuestionForm = ({addQuestion, editing, updateQuestion,}) => {
    const [formData, setFormData] = useState({
        question: "", answer: "", mainFeatures: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        const payload = {
            question: formData.question,
            answer: formData.answer,
            mainFeatures: formData.mainFeatures.split(",").map((item) => item.trim()),
        };

        if (editing) {
            updateQuestion(payload);
        } else {
            addQuestion(payload);
        }

        setFormData({
            question: "",
            answer: "",
            mainFeatures: ""
        })
    }

    return (
        <>
            {/* JSX */}
            <form onSubmit={handleSubmit}>
                <input placeholder="Question" value={formData.question}
                    onChange={(e) => setFormData({...formData, question: e.target.value,})}
                />

                <input placeholder="Answer" value={formData.answer}
                    onChange={(e) => setFormData({...formData, answer: e.target.value,})}
                />

                <input placeholder="Feature1, Feature 2..." value={formData.mainFeatures}
                    onChange={(e) => setFormData({...formData, mainFeatures: e.target.value,})}
                />

                <button type="sumbit">{editing ? "Update" : "Add"}</button>
            </form>
        </>
    )
}

export default QuestionForm