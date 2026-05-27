import { User } from "../models/user.js";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
const Secret_Key = "Sumit8076@"
export const register = async(req,res) =>{
    try {
    const {name,email,password}= req.body;
    const hashed = await bcrypt.hash(password,10)
    const user = await User.create({
       name:name,
        email:email,
        password:hashed})
    if (!user) {
        return res.status(401).json({
            success:false,
            msg:"Registration Failed"
        })
    }
    return res.status(201).json({
        success:true,
        msg:"Signup Successfull"
    })
     } catch (error) {
        console.log(error)
        return res.json({error:error})
    }
}

export const login = async(req,res)=>{
    try {
        const {email,password} = req.body;
        const user = await User.findOne({email})
        if (!user) {
            return res.status(404).json({
                success:false,
                msg:"User not exists"
            })
        }
        const isMatch = await bcrypt.compare(password,user.password)
        if (!isMatch) {
            return res.send("Pssword doesn't match")
        }
        const token =  jwt.sign({user:user._id},
            Secret_Key
        )
        return res.cookie("token",token).status(201).json({
            success:true,
            msg:"User Loggedin Successfully",
            
        })
    } catch (error) {
        console.log(error)
    }
}