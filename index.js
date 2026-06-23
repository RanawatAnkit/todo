import express from "express";
import jwt from "jsonwebtoken";
const app =express();
import { authmiddleware } from "./middleware.js";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import { Usermodel,Todomodel } from "./model.js";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const filename=fileURLToPath(import.meta.url);
const __dirname = path.dirname(filename)

app.use(express.json());

//let userid=2;
//let todoid=2;
//
//let user=[{
//    id:1,
//    username:"ankit",
//    password:"123"
//}]          
//
//let todos=[{
//    describetion:"first todo",
//    userid:1
//}]


app.post("/signup",async (req,res) =>{
    const username=req.body.username;
    const password=req.body.password;
    //const userexist=usermodel.find((u)=> u.username===username);
    const existinguser=await Usermodel.findOne({
        username:username,
        password:password
    })
    console.log(existinguser)
    if(existinguser){
        res.status(411).json({
            message:"user already exist"
        })
        return
    }

    //user.push({
      //  username,
      //  password,
      //  id:userid++
    //})

    await Usermodel.create({
        username,
        password
    })

    console.log("here")
    res.json({
        message:"you have  signup"
    })
})

app.post("/signin",async(req,res) => {
    const username=req.body.username;
    const password=req.body.password;

    const userexist= await Usermodel.findOne(
        {
            username,
            password
        }
    );

    if(!userexist){
        return res.status(411).json({
            message:"user not exist"
    })
    } 

    const token=jwt.sign({
        userid:userexist._id.toString()
    },process.env.JWT_SECRET)

    console.log(token);

    res.json({
        token
    })
})

app.post("/addtodo",authmiddleware,async (req,res)=>{
    const userid=req.userid
    const todo=req.body.todo

    console.log(todo);
    await Todomodel.create({
       describtion:todo,
       userid:userid 
    })
    
    res.json({
        message:"done"
    })
})

app.get("/gettodos", authmiddleware, async(req, res) => {
    const userid = req.userid;
    console.log(userid);
    const usertodo = await Todomodel.find({userid});
    console.log(usertodo);
    res.json({
        todos: usertodo
    });
});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/signin", (req, res) => {
    res.sendFile(path.join(__dirname, "signin.html"));
});


app.get("/signup", (req, res) => {
    res.sendFile(path.join(__dirname, "signup.html"));
});

app.listen(process.env.PORT,()=>{
    console.log(`server running on port ${process.env.PORT}`);
})