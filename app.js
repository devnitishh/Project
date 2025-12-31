import express from "express";
import convertRoutes from "./routes/convert.routes.js";
import { ensureDir } from "./utils/ensureDis.js";
ensureDir("src/uploads");
ensureDir("src/videos");
const app = express();
app.use(express.json());
//Dummy API checkup
app.get("/",(req,res)=>{
    return res.json({message:"API is healthy"});
});
app.use("/convert",convertRoutes);
export default app;