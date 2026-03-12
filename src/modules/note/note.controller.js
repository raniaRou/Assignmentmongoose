import {  Router } from "express";
import * as NS from "./note.service.js";
import { authentication } from './../../middleware/authentication.js';
const noteRouter = Router()



noteRouter.post("/create" , authentication , NS.createNote) 
noteRouter.patch("/update/:noteId", authentication , NS.updateNote)
noteRouter.put("/replace/:noteId", authentication , NS.replaceNotte)
noteRouter.patch("/all", authentication , NS.updateAllNote)
noteRouter.delete("/:noteId", authentication , NS.deleteNote)
noteRouter.get("/:id" ,authentication , NS.getNote )
noteRouter.get("/note-by-content" ,authentication , NS.getNoteByContent )
noteRouter.get("/note-with-user" ,authentication , NS.getNoteWithUser)
noteRouter.delete("/delete" ,authentication, NS.deleteAllNotesForUser )


export default noteRouter

