import { createNoteRepo, getNotesRepo } from "../repositories/notes.repository.js"

export const getNotesService=async(id)=>{
    return await getNotesRepo(id)
}

export const createNoteService = async (noteData) => {
  return await createNoteRepo(noteData);
};