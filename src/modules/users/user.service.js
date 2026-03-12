import userModel from "../../DB/models/user.model.js"
import bcrypt from "bcrypt";
import CryptoJS from "crypto-js";
import jwt from "jsonwebtoken";





// export const  createUser = async(req,res,next)=>{
// try {

// const user = await userModel.create(req.body); 
// return res.status(201).json({message:"done" , user})
// } catch (error) {
// return res.status(409).json({message:" created failed" , error})
// }
// }

// export const getUsers = async(req,res,next)=>{
//     try {
//         const user=await userModel.find()
//     return res.status(201).json({message:"done" , user})
//     } catch (error) {
//         return res.status(409).json({message:"error" , error})
//     }
// }


export const signUp = async (req ,res , next)=>{

try {
    const {name , email , password , phone , age} = req.body

    const emailExist = await userModel.findOne({email}); 
    if(emailExist){
     return  res.status(409).json({ message: "Email already exists" });
    }
     const hashedPassword = await bcrypt.hash(password, 10) ;
    const encryptedPhone = CryptoJS.AES.encrypt(phone, "raniaaaa@55556").toString();

const user = await userModel.create({name , email , password:hashedPassword , phone :encryptedPhone , age})


 return res.status(201).json({ message: "User created successfully", user });


} catch (error) {
     return res.status(500).json({
        message: "User creation failed",
        error: error.message
    });
    
}

}


export const userLogin = async (req , res , next)=>{

    const {email , password}= req.body ; 
    
    try {

        const user  =  await userModel.findOne({email}) 
        if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

        const isMatch = await bcrypt.compare(password , user.password)
  if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
   


        const token = jwt.sign({userId:user._id},
            "succes login" , 
            { expiresIn: "1h" } 
        );
   console.log(token);
   
        return res.status(200).json({
            message: "login successfully", 
            token:token
        })





    } catch (error) {
         return res.status(500).json({ message: "Server error", error });
        
    }
}

export const userUpdate = async (req,res,next)=>{

try {
    const token = req.headers.token;


const decoded = jwt.verify(token, "succes login");

const userId = decoded.userId;





    const {name , email , age}= req.body ; 

    const user = await userModel.findById(userId) 

    if(!user){
         return res.status(404).json({message:"user not found"})
    }

    const emailExist = await userModel.findOne({email}) ; 

   if (emailExist && emailExist._id.toString() !== userId) {
    return res.status(409).json({ message: "Email already exists" });
}
    
    const userUpdate = await userModel.findByIdAndUpdate(
      userId,
      { name, email, age },
      { new: true, runValidators: true }
    );


return res.status(200).json({
    message:" user update" , userUpdate
})

} catch (error) {
    
return res.status(500).json({
    message:"server error" , error})
}

}


export const deleteUser= async(req,res,next)=>{

    try {
            const token = req.headers.token;
    if (!token) {
      return res.status(401).json({ message: "Token required" });
    }

   
       const decoded = jwt.verify(token, "succes login");
    const userId = decoded.userId;

     const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

     await userModel.findByIdAndDelete(userId);

    return res.status(200).json({ message: "User deleted successfully" });







    } catch (error) {
           return res.status(500).json({ message: "Server error", error: error.message });
    }


}

export const getUsers = async(req ,res,next)=>{
    try {
        

        const token = req.headers.authorization;
    if (!token) {
      return res.status(401).json({ message: "Token required" });
    }

      const realToken = token.split(" ")[1];
       const decoded = jwt.verify(realToken, "succes login");
    const userId = decoded.userId;

     const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

  
    return res.status(200).json({ message: "done" , user });



    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
}