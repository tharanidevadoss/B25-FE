import React, { useState,useEffect } from 'react'
import axios from 'axios'

const GetUSer = () => {
  const [data,setData]=useState([])
  useEffect(()=>{
getuserdetails();
  },[])
  const getuserdetails=async()=>{
try{
  const token=localStorage.getItem("token");
  console.log(token);
  
  const res=await axios.get("http://localhost:3000/reg/getuser",{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  console.log(res.data.result);
  
  setData(res.data.result)
}
catch(err)
{
  console.log("Error in data",err);
  
}
  }
  return (
    <div>
      <h1>My data</h1>
      <ul>
        {
          data.map((item)=>(
            <li key={item._id}>
              {item.name}...{item.email}
            </li>
          ))
        }
      </ul>
    </div>
  )
}

export default GetUSer
