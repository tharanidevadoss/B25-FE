import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  useEffect(()=>{
    localStorage.removeItem("token")
  })
  return (
    <div>
      <h1>Employee Registration</h1>
      <nav>
        <ul>
            <button className='btn btn-primary'><Link style={{color:'white',textDecoration:'none'}} to="/register">Register</Link></button>
            <button className='btn btn-primary'><Link style={{color:'white',textDecoration:'none'}} to="/login">Login</Link></button>
            <button className='btn btn-primary' ><Link style={{color:'white',textDecoration:'none'}} to='/getuser'>Get Details</Link></button>
        </ul>
      </nav>
    </div>
  )
}

export default Home
