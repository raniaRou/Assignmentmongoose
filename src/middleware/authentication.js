
import jwt from "jsonwebtoken" ;

export const authentication =   (req , res ,next)=>{

const token = req.headers.token




 if (!token) {
    return res.status(401).json({ message: "Token required" })
  }


  try {
    
const decode = jwt.verify(token, "succes login")

req.user = decode
next()

  } catch (error) {
     return res.status(401).json({ message: "Invalid token" , error})
  }



}