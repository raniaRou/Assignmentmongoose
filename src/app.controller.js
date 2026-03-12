import express from "express" ; 
import checkConnectionBD from "./DB/connectionDB.js";
import userRouter from "./modules/users/user.controller.js";
import noteRouter from "./modules/note/note.controller.js";


const app = express(); 
const port = 3000;


const bootstrap = ()=>{

app.use(express.json());

checkConnectionBD()

app.use("/users" , userRouter);

app.use("/note", noteRouter) ; 




app.use("{/*demo}" , (req,res,next)=>{
    return res.status(404).json({message:` 404 url not found`})
})

app.listen(port , ()=>{
    console.log({message:`server ia runing on port = 3000`});
    
})




}


export default bootstrap