import express from "express";
import cors from "cors";
import { errorMiddleware } from "./middlewares/errorMiddleware.js";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

export const app = express();

app.use(express.json());
app.use(cors());
app.use("/api/", userRoutes);
app.use(errorMiddleware);
