import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const navigate = useNavigate()
const handleLogin = async (e) => {
    
    e.preventDefault();
    try {
        const body = {email,password}
        const res = await axios.post("http://localhost:3000/api/login",body)
        if (res.data.success) {
            navigate('/')
        }
        console.log(res)
    } catch (error) {
        console.log(error)
    }
}

  return (
    <div>
      <h1>Login</h1>
     <form action="" method="post" onSubmit={handleLogin}>
        <input type="text" placeholder='Enter email' onChange={(e)=>setEmail(e.target.value)}  value={email}/> <br />
        <input type="text" placeholder='Enter password' onChange={(e)=>setPassword(e.target.value)}  value={password}/> <br />
    <button>Submit</button>
     </form>
    </div>
  )
}

export default Login
