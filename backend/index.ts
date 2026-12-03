// import Express = require("express")

import  express  from "express"
import { connectDB } from "./config/db.js"

const app = express()

async function startServer(){
    await connectDB()

    app.listen(3000, ()=>{
        console.log("server running on port 3000")
    })
}

startServer().catch(console.error)