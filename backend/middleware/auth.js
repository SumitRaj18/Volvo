import jwt from 'jsonwebtoken'

const SecretKey = "Sumit8076@"
export const authUser = async (req,res,next) => {
    const token = req.cookie("token");
    if (!token) {
        return res.status(404).json({msg:"Token not Provided"})
    }
    const decoded = jwt.verify(token,SecretKey)
    req.user = decoded._id
    if (!verify) {
        return res.status(400).json({msg:"Token not match"})
    }
    next()
}