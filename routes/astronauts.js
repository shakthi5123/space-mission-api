import express from "express"
import AppError from "../utils/AppError.js"
import { astronauts } from "../data/astronauts.js"

const route = express.Router()

// GET all astronauts
route.get("/", (req, res) => {
    res.json({ status: "success", data: astronauts})
})

// GET astronaut by ID
route.get("/:id", (req, res) => {
    try {
        const astronaut = astronauts.find(a => a.id === Number(req.params.id))
        if(!astronaut) return next(new AppError("Astronaut not found", 404))
        res.json({status: "success", data: astronaut })
    } catch (err) {
        next(err)
    }
})

export default route;