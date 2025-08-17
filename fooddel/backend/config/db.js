import mongoose from "mongoose";
export const connetDB=async()=>{
  await mongoose.connect("mongodb+srv://ky550563:Pu2KuVUGCfrId8fV@cluster0.p8nmcxn.mongodb.net/fooddelivery").then(()=>{
    console.log("DB connected");
  })
}