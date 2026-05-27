import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
const [name,setName]= useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const handleSignup = async (e) => {
    const navigate = useNavigate()
    e.preventDefault();
    try {
        const body = {name,email,password}
        const res = await axios.post("http://localhost:3000/api/signup",body)
        if (res.data.success) {
            navigate("/login")
        }
        console.log(res)
    } catch (error) {
        console.log(error)
    }
}

  return (
    <div>
      <h1>Signup</h1>
     <form action="" method="post" onSubmit={handleSignup}>
        <input type="text" placeholder='Enter name' onChange={(e)=>setName(e.target.value)}  value={name}/> <br />
        <input type="text" placeholder='Enter email' onChange={(e)=>setEmail(e.target.value)}  value={email}/> <br />
        <input type="text" placeholder='Enter password' onChange={(e)=>setPassword(e.target.value)}  value={password}/> <br />
    <button>Submit</button>
     </form>
    </div>
  )
}

export default Signup
