import express from "express"
import missionsRouter from "./routes/missions.js"
import astronautsRouter from "./routes/astronauts.js"
import errorHandler from "./middleware/errorHandler.js"

const app = express()
const port = 3000

app.use(express.json())

//Routes
app.use("/missions", missionsRouter)
app.use("/astronauts", astronautsRouter)

app.get("/",(req, res) => {
    res.send("Welcome to Shakthi's Space Mission Api in the url type/missions after localhost 3000")
})

// Error handling middleware (last)
app.use(errorHandler)

app.listen(port, () => {
  console.log(`🚀 Space Mission API running on http://localhost:${port}`);
});