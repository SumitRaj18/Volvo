const express = require('express')
const mongoose = require("mongoose")
const cors = require("cors")
const { register, login } = require('./controllers/handleUsers.js')
const { authUser } = require('./middleware/auth.js')

mongoose.connect("mongodb+srv://Sumit:Sumit8076@cluster0.eqya0hv.mongodb.net/Volvrit").then
(()=>console.log("Mongo Connected")).catch
((error)=>console.log(error))


const app = express()
app.use(cors())
app.use(express.json())

app.post("/api/signup",register)

app.post("/api/login",login)


app.listen(3000,()=>{
    console.log("Server is running at 3000")
})