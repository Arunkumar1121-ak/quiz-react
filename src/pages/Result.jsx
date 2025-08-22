import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Result = ( {user , score}) => {
    const navigator = useNavigate();
    useEffect(()=> {
        if(!user){
            navigator("/home");
        
        }
    },[user]);
    
  return (
    <div className='bg-blue-300 flex flex-col items-center p-4 m-3 w-2/3 text-center rounded-lg gap-7 mx-auto'>
        <h1 className='text-4xl font-bold'>Quiz over</h1>
        <h2 className='text-2xl'>Hello <span style={{textTransform:'uppercase'}}>{user}</span>, Your score is {score}</h2>
    </div>
  )
}

export default Result