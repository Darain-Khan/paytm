import mongoose from "mongoose"
import dotenv from "dotenv"
import dns from "node:dns"

dotenv.config()

export async function connectDB() {
    const uri = process.env.MONGODB_URI

    if(!uri){
        throw new Error("MONGODB_URI is missing")
    }

    //TODO: remove this workaround after resolving local DNS issues
    dns.setServers(["8.8.8.8", "8.8.4.4"])

    await mongoose.connect(uri)
    console.log("mongoDB connected successfully")
}
