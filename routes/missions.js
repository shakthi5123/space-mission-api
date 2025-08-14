import express from "express"
import { missions } from "../data/missions.js"
import AppError from "../utils/AppError.js" // the report of what went wrong

const route = express.Router()

// GET all missions
route.get("/", (req, res) => {
    res.json({status: "success", data: missions})
})

// GET mission by ID
route.get("/:id", (req, res, next) => {
   try {
    const mission = missions.find(m => m.id === Number(req.params.id))
    if(!mission) return next(new AppError("Mission not found", 404));
    res.json({status: "success", data: mission})
   } catch (err) {
        next(err)
   }
})

// CREATE mission
route.post("/", (req, res) => {
    try {
        const { name, launchDate, status } = req.body
        if(!name || !launchDate, !status ){
            return next(new AppError("All fields are required", 400))
        }
        const newMission = { id: missions.length + 1, ...req.body}
        missions.push(newMission)
        res.status(201).json({ status: "success", data: newMission });
    } catch (err) {
        next(err)
    }
})

export default route;