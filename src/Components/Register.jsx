import React, { useState } from 'react'
import {Link,useNavigate} from 'react-router-dom'
import axios from 'axios'

const Register = () => {
    const [profilename,setProfilename]= useState({
        name:"",
        email:"",
        password:""
    })
    const handleChange=(e)=>{
            setProfilename({...profilename,[e.target.name]:e.target.value})
    }
    const handleSubmit=(e)=>{
        const reg={
            name:profilename.name,
            email:profilename.email,
            password:profilename.password
        }
        e.preventDefault();
        axios.post("http://localhost:3000/reg/register",reg)
        .then(result=>console.log(result.data))
        alert("Registered successfuly")
        setProfilename({
             name:"",
        email:"",
        password:""
        })
    }
  return (
    <div className='d-flex justify-content-center'>
     <div className='bg-white p-5 rounded m-5'>
        <button className='btn btn-warning'><Link to='/'>Home</Link></button>
        <h2 style={{color:'green'}}>Register</h2>
        <form method="POST" onSubmit={handleSubmit} >
            <div className='mb-3'>
                <label>Name</label>
                <input type='text' placeholder='Enter ur name' className='form-control ' name='name' value={profilename.name} onChange={handleChange}/>
            </div>
            <div className='mb-3'>
                <label>Email</label>
                <input type='email' placeholder='Enter ur email' className='form-control ' name='email' value={profilename.email} onChange={handleChange}/>
            </div>
            <div className='mb-3'>
                <label>Password</label>
                <input type='password' placeholder='Enter ur password' className='form-control ' name='password' value={profilename.password} onChange={handleChange}/>
            </div>
            <button type='submit' className='btn btn-success w-100'>Register</button>
            <button className='btn btn-white'><Link to='/login'>Sign in</Link></button>
        </form>
     </div>
    </div>
  )
}

export default Register
