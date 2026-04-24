import express from "express";
import { createOxygen } from "../controller/oxygencontroller.js";
const oxygenRouter = express.Router();  
// Post Method
oxygenRouter.post("/create-oxygen", createOxygen);
export default oxygenRouter;