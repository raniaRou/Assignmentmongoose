import mongoose, { Types } from "mongoose";

const notesSchema = new mongoose.Schema({
    title :{
        type : String , 
        required : true ,
        lowercase: true
    },
    content : {
        type:String , 
        required : true , 
    },
    userId : {
        type:Types.ObjectId,
        required:true , 
        ref:"user"
    }
})

 const noteModel = mongoose.models.notes || mongoose.model("notes", notesSchema)
 
 export default noteModel 