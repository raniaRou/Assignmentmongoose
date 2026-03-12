import mongoose from "mongoose"




const checkConnectionBD = async()=>{
    await mongoose.connect("mongodb://localhost:27017/mongooseApp" , {serverSelectionTimeoutMS:5000})
    .then(()=>{
        console.log("DB connected sucessfully");
    }).catch((error)=>{
console.log("DB connceted faild" , error);
    })   
}

export default checkConnectionBD                                                                                                           


