import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true, 
        trim : true
    },
    email:{
        type:String , 
        required:true , 
        unique : true , 
        trim: true 
    }, 
    password:{
type:String,
required:true,
trim:true
    },
    age :{
        type:Number, 
        min : 18 , 
        max : 60, 
        required:true 
    },
   phone :{
 type:String , 
 required:true

   },
    confirmed :Boolean


},{
    timestamps:false , 
    autoCreate:true
})


const userModel = mongoose.models.user || mongoose.model("user" , userSchema) ;

export default userModel