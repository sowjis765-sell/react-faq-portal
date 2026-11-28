// src/components/QuestionList.jsx

const QuestionList = ({ questions, deleteQuestion, }) => {

    return (
        <>
            {/* JSX */}
            <div>
                {questions.map((q) => (
                    <div key={q.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px"}}>
                        <h3>{q.question}</h3>
                        <p>{q.answer}</p>
                        <ul>
                            {q.mainFeatures.map((f, index) => (
                                <li key={index}>{f}</li>
                            ))}
                        </ul>

                        <button onClick={() => deleteQuestion(q._id)}>Delete</button>
                    </div>
                ))}
            </div>
        </>
    )
}

export default QuestionList;