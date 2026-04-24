import express from 'express';
import { createGame } from '../controller/gameController.js';
const gameRouter = express.Router();
// Post Method
gameRouter.post("/create-game", createGame);
export default gameRouter;