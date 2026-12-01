import express from "express";
import cors from "cors";
import tareasRouter from "./Service/TareaService.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Servidor de tareas - Francisco Emmanuel Fuentes Perez")
});

app.use("/tareas", tareasRouter);

export default app;
