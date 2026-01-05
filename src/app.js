import express from "express";
import authRoutes from "./routes/auth.routes.js";
import cors from "cors";
import notesRouter from "./routes/notes.routes.js";
const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  })
);

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRouter);

export default app;
