import mongoose from "mongoose";

const connection = mongoose.connect("mongodb://127.0.0.1:27017/stackdot")
   .then(() => {
    console.log("database connected");
   })
   .catch((error) => {
    console.log("connection error: ", error);
   });

export default connection;

