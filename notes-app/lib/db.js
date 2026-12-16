import mongoose from "mongoose";

export async function connectDb() {
    try{

        await mongoose.connect("mongodb://localhost:27017/notes-app")
    }
    catch(error){
        throw new Error (error)
    }
}