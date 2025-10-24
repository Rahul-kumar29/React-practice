import { useState } from 'react'
import userContextPorvider from "./Context/userContextProvider";
import Login from './Components/Login/Login';
import Profile from './Components/Profile/Profile';


function App() {
  return (
    <div className='text-3xl text-white p-4 m-4 text-center bg-gray-500'>
        <h2 >This is the App Page</h2>
        <Login/>
        <Profile/>
    </div>
  )
}

export default App
