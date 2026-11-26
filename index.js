import express from 'express'
import mongoose from 'mongoose'
import userRouter from "./Routers/userRouter.js"
import productRouter from "./Routers/productRouter.js"
import jwt from "jsonwebtoken"
import authorizeUser from "./lib/jwtMiddleware.js"





let mongoURI = "mongodb+srv://admin:1234@cluster0.bv3xdiy.mongodb.net/i-computers"
 mongoose.connect(mongoURI)
.then(() =>{ console.log("Connected to MongoDB")})
.catch((error) =>{ console.log("Not connected to MongoDB", error)})


let app = express()

app.use(express.json())
app.use(express.urlencoded({extended :true}))

app.use(authorizeUser)


app.use("/users", userRouter)
app.use("/products", productRouter)


app.listen(3000, ()=>{console.log("Server Starded")} ) //arrow function