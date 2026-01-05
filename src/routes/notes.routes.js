import express from "express"
import { createNotes, getNotes } from "../controllers/notes.controller.js"
import authMiddleware from "../middleware/authMiddleware.js"

const notesRouter=express.Router()
notesRouter.get("/getNotes", authMiddleware,getNotes)
notesRouter.post("/createNote",authMiddleware,createNotes)

export default notesRouter