import express from 'express';
import dotenv from 'dotenv';
import connectDB from './data_base/connection.js';
import authRouter from './routers/authrouters.js';
import productRouter from './routers/productrouter.js';
import oxygenRouter from './routers/oxygenrouters.js';
import cricketRouter from './routers/cricketrouter.js'; 
import gameRouter from './routers/gameRouter.js';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT;

app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello, World!" });
});

app.get("/heart-beat", (req, res) => {
  res.status(200).json({ message: "Server is alive!" });
});

app.post("/echo", (req, res) => {
  const { name } = req.body;
  res.status(200).json({ echo: `Hello, ${name}` });
});

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/product", productRouter);
app.use("/api/v1/oxygen", oxygenRouter);
app.use("/api/v1/cricket", cricketRouter);
app.use("/api/v1/game", gameRouter);  


// Connect DB first, then start server

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    connectDB();
  });
