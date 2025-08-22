import React, { useState, useEffect } from 'react'
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';

const questions = [
    {
        question: "What is React",
        options: ["library", "Framework", "Language"],
        answer: "library",
    },
    {
        question: "What is Angular",
        options: ["library", "Framework", "Language"],
        answer: "Framework",
    },
];

const Quiz = ({ setscore, user }) => {



    const [questionidx, setquestionidx] = useState(0)
    const navigator = useNavigate();
    useEffect(()=> {
        if(!user){
            navigator("/home");
        
        }
    },[user]);
    

    const handleAnswer = (SelectedAns) => {
        const iscorrect = SelectedAns === questions[questionidx].answer;
        if (iscorrect) {
            setscore((prevscore) => prevscore + 1);

        }
        if (questionidx < questions.length - 1) {
            setquestionidx((previdx) => previdx + 1);
        }
        else {

            navigator("/result");
        }

    }

    return (
        <div className='bg-blue-300 flex flex-col items-center p-4 m-3 w-2/3 text-center rounded-lg gap-7 mx-auto'>
            <h1 className='text-white text-4xl font-bold'>Quiz Page</h1>
            <h2 className='text-2xl'>{questionidx + 1}. {questions[questionidx].question}</h2>
            {questions[questionidx].options.map((option, idx) => (
                <button key={idx} className='bg-gray-300 rounded-lg hover:bg-gray-100 px-2 py-1 m-2' onClick={() => handleAnswer(option)}>{option}</button>
            ))}
            <br />
            <br />
            <br />           
             <Link to="/home" className=" underline">Back to home</Link>

        </div>


    )
}

export default Quiz