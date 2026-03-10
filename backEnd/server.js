import express from "express";
import connection from "./DB/connection.js";    
import router from "./API/routes.js";
import morgan from "morgan";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));
app.use("/api/reports", router);

app.listen(3000, async () => {
    await connection;
    console.log("server is run on port 3000");
});

export default app;
