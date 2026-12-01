import { Router } from "express";

const tareasRouter = Router();

const tareas = [
    {id: 1, titulo: "Tarea 1", completada: false}
]

let siguienteId = 2

function idValido(valor){
    return /^\d+$/.test(valor)
}

tareasRouter.get("/", (req, res) =>{
    res.status(200).json(tareas)
})

tareasRouter.get("/:id", (req, res) =>{
    const id = req.params.id

    if(!idValido(id)){
        res.status(400).json({error: "El id debe ser un numero"})
        return
    }

    const tarea = tareas.find(tarea => tarea.id === parseInt(id))
    if(!tarea){
        res.status(404).json({error: "Tarea no encontrada"})
        return
    }

    res.status(200).json(tarea)
})

tareasRouter.post("/", (req, res) =>{
    const {titulo} = req.body || {}

    if(typeof titulo !== "string" || titulo.trim() === ""){
        res.status(400).json({error: "El titulo es requerido y debe ser texto"})
        return
    }

    const nuevaTarea = {
        id: siguienteId,
        titulo: titulo.trim(),
        completada: false
    }
    siguienteId++

    tareas.push(nuevaTarea)
    res.status(201).json(nuevaTarea)
})

tareasRouter.patch("/:id", (req, res)=>{
    const id = req.params.id
    const {titulo, completada} = req.body || {}

    if(!idValido(id)){
        res.status(400).json({error: "El id debe ser un numero"})
        return
    }

    if(typeof titulo !== "string" || titulo.trim() === ""){
        res.status(400).json({error: "El titulo es requerido y debe ser texto"})
        return
    }

    if(typeof completada !== "boolean"){
        res.status(400).json({error: "completada es requerida y debe ser true o false"})
        return
    }

    const tarea = tareas.find(tarea => tarea.id === parseInt(id))
    if(!tarea){
        res.status(404).json({error: "Tarea no encontrada"})
        return
    }

    tarea.titulo = titulo.trim()
    tarea.completada = completada

    res.status(200).json(tarea)
})

tareasRouter.delete("/:id", (req, res) =>{
    const id = req.params.id

    if(!idValido(id)){
        res.status(400).json({error: "El id debe ser un numero"})
        return
    }

    const posicion = tareas.findIndex(tarea => tarea.id === parseInt(id))
    if(posicion === -1){
        res.status(404).json({error: "Tarea no encontrada"})
        return
    }

    const eliminada = tareas.splice(posicion, 1)[0]
    res.status(200).json(eliminada)
})

export default tareasRouter;
