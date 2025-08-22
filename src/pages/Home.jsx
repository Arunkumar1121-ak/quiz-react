import React from 'react'
import { useNavigate } from 'react-router-dom';

const Home = ({ user, setUser }) => {
  console.log("user", user.length)

  const navigator = useNavigate();
const handleSubmit = (e) => {
  e.preventDefault();   // stop form from refreshing page
  navigator("/quiz");
};


  return (
    <div className='bg-blue-300 flex flex-col items-center p-4 m-3 w-fit text-center rounded-lg gap-7 mx-auto'>
      <h1 className='text-4xl font-bold'>Welcome to Quiz App.. !</h1>
      <form onSubmit={handleSubmit}>
        <section>
          <label htmlFor="name" className='text-2xl'>Name: </label>
          <input
            type="text"
            id='name'
            name='name'
            className='border border-gray-800 p-1 bg-gray-200 focus:outline-none '
            required
            value={user}
            onChange={(e) => setUser(e.target.value)} // ✅ FIXED
          />

        </section>
        <br />
        <button type='submit' disabled={user.length === 0} className='bg-gray-300 text-black hover:bg-gray-200 px-2 py-1 rounded-lg'>Submit</button>
      </form>
    </div>
  )
}

export default Home