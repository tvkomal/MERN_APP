import notesModel from "../models/notes.model.js";

export const getNotesRepo = async (id) => {
  return await notesModel.find({ user: id })
      .sort({ createdAt: -1 });
};

export const createNoteRepo = async(noteData) => {
  return await notesModel.create(noteData);
};