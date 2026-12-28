import React, { useState } from 'react'
import { login } from '../services/studentService'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
    const [error,setError] =useState("")
const navigate = useNavigate()
    const handleLogin = async ()=>{
       
        try {
    setError("");

    await login("soniageorge111@gmail.com","admin123")
    alert("Login successful");
    navigate('/')
  } catch (error) {
    setError(error.message);
  }
    }
  return (
    <div>
    {error ? 
  <div className="text-red-500">
    <p>{error}</p>
    <Link to={'/login'}>Reload</Link>
  </div>
  :
  <button onClick={handleLogin}>Login</button>
}

</div>
  )
}

export default Login