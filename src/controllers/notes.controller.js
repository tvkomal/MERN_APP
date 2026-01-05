import { createNoteService, getNotesService } from "../services/notes.service.js";

export const getNotes=async(req,res)=>{
    console.log(req.user);
    
        const notes=await getNotesService(req.user.id);
        res.json(notes)
}
export const createNotes=async(req,res)=>{
    const noteData={...req.body,user:req.user.id}
    const note=await createNoteService(noteData)
    res.json(note)
}