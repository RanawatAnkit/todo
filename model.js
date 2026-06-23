import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

mongoose.connect(process.env.MONGO_URL);
const Schema=mongoose.Schema



const userdb=new Schema({
    username:String,
    password:String
})

const tododb=new Schema({
    describtion:String,
    userid:Schema.ObjectId
})


const Usermodel=mongoose.model('users',userdb);
const Todomodel=mongoose.model('todos',tododb);

export {
    Usermodel,
    Todomodel
};