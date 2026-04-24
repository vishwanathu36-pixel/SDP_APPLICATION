import express from "express";
import { createCricket } from "../controller/cricketcontroller.js";
const cricketRouter = express.Router();
// Post Method
cricketRouter.post("/create-cricket", createCricket);
export default cricketRouter;
