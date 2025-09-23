import express from 'express'
import 'dotenv/config'
import cors from "cors"
import connectDB from "./configs/db.js"
import { clerkMiddleware } from '@clerk/express'
import bodyParser from "body-parser";
import clerkWebhooks from './controllers/clerkWebhooks.js'

connectDB()

const app=express();

app.use(cors()) // allow the frontend to connect with backend  enable cross origin resource sharing

//middleware
app.use(express.json())
app.use(clerkMiddleware())

const port= process.env.PORT || 3000;

// api listen to clerk webhooks
app.use("/api/clerk", bodyParser.raw({ type: "application/json" }), clerkWebhooks);

app.listen(port,()=>{
    console.log(`app is listening on port ${port}`);
})

app.get('/',(req,res)=>{
    res.send("api is working fine and the first api is created hi");
})

