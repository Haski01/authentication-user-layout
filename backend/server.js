import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

import connectToMongoose from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

//cors
app.use(
  cors({
    origin: "http://localhost:3000", // change to your frontend URL
    credentials: true,
  })
);

// Middlewares
app.use(express.json());
app.use(cookieParser());

//tesing route
app.get("/", (req, res) => {
  res.send("working");
});

// Routes
app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`server listening on port ${PORT}`);
  connectToMongoose();
});

// environment variables
/*
PORT
MONGO_URI
JWT_SECRET
NODE_ENV=development
*/
