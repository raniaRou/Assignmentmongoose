import noteModel from "../../DB/models/notes.model.js";


export const createNote = async (req , res , next)=>{

const { title, content }= req.body ; 

const note = noteModel.create({
    title,
    content,
    userId: req.user.userId 
})

return res.status(201).json({
    message: "Note created successfully", note })

}

export const updateNote = async (req , res , next)=>{
    const {title , content}= req.body; 

   
    const {noteId} = req.params ;

     const userId = req.user.id
    
    const note =await noteModel.findById(noteId)

if(!note){
    return res.status(404).json({
        message:"note not found"  
    })
}


  if(  note.userId.toString() !== userId){
     return res.status(403).json({ message: "you are not the owner" })
  }



const noteUpdate = await noteModel.findByIdAndUpdate(noteId , { title,content} , { new: true, runValidators: true })


return res.status(200).json({
    message: "update",
    noteUpdate 
})


}

export const replaceNotte = async(req , res , next)=>{

    const {noteId} = req.params
    const userId = req.user.id 

    const note = await noteModel.findOneAndReplace( { _id: noteId, userId: userId } , {
          title: req.body.title,
       content: req.body.content,
         userId: userId
    }, {new:true , runValidators:true} )

    if(!note){
        return res.status(404).json({
               message:"note note found or not owner" })
    }

    return res.status(200).json({message:"replaced successfully" , note})


}


export const updateAllNote = async (req , res , next)=>{

    const {title} = req.body 

    const userId = req.user.id 

    const newTitle = await noteModel.updateMany({userId :userId}, {title :title})

    if(newTitle.matchedCount==0){
        return res.status(400).json({message:"no note found "})
    }
    return res.status(200).json({message:"all notes updates"})
}

export const deleteNote = async(req , res , next)=>{
    const {noteId}= req.params ; 
    const userId = req.user.id ; 

    const note = await noteModel.findById(noteId)

    if(!note){
        return res.status(404).json({message:"note not found"})
    }

    if(note.userId.toString()!== userId){
return res.status(400).json({message:"you are not the owner"})
    }
    const deleteNote = await noteModel.findByIdAndDelete(noteId)

    return res.status(200).json({message:"deleted successfully" , deleteNote})
}

export const getNote = async (req ,res , next)=>{

    const {noteId}= req.params ; 
    const userId= req.user.id ; 


  try {
      const note = await noteModel.findById(noteId)

            if(!note){
        return res.status(404).json({message:"note not found"})
      }

      if(note.userId.toString() !== userId){
        return res.status(403).json({message:"you are not the owner"})
      }

      return res.status(200).json({message:"done" , note})
  } catch (error) {
    return res.status(500).json({message:"error" , error})
  }
}


export const getNoteByContent = async(req , res , next)=>{
    const {content}= req.query ; 
    const userId = req.user.id ; 

 try {
       const note = await noteModel.findOne({userId:userId, content : content})
    if(!note){
           return res.status(404).json({message:"note not found"})
    }
    return res.status(200).json({message:"done" , note})
 } catch (error) {
       return res.status(500).json({message:"error" , error})
 }
}

export const getNoteWithUser = async(req,res,next)=>{

const userId=req.user.id
 const notes= await noteModel.find({userId}).select("title userId createdAt").populate({
        path: "userId",
        select: "email"
    })

     if (!notes || notes.length === 0) {
        return res.status(404).json({ message: "No notes found" })
    }



  return res.status(200).json({
        message: "done",
        notes
    })


}


export const deleteAllNotesForUser = async(req , res , next)=>{
    const userId = req.user.id

    const notes = await noteModel.deleteMany({userId})

if (notes.deletedCount === 0) {
    return res.status(404).json({ message: "no notes found" })
}
    return res.status(200).json({message:"deleted" })
}