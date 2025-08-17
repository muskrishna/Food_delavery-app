import express from "express";

import cors from "cors";
import { connetDB } from "./config/db.js";
import foodRouter from "./routes/foodroute.js";
import userRouter from "./routes/UserRoute.js";
import "dotenv/config"
import cartRouter from "./routes/CartRoute.js";
import orderRouter from "./routes/OrderRoute.js";



// app config
const app = express();
const port=3000;

// middlewares
app.use(express.json());
app.use(cors());


//db connection
connetDB();

//api end point

app.use("/api/food",foodRouter);
app.use("/images",express.static('uploads'));
app.use("/api/user",userRouter);
app.use("/api/cart",cartRouter);
app.use("/api/order",orderRouter);

app.get("/", (req, res) => {
  res.send("Hello World!");
})

// server starting point
app.listen(port,(req,res)=>{
  console.log(`Backend is running on ${port}`);
  
});



