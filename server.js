import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDb from "./db.js";
import authRoutes from "./routes/authRoutes.js"
import lessonRoutes from "./routes/lessonRoutes.js";

dotenv.config();
const app = express();
await connectDb();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/api', (req, res) => {
  res.json({ message: "Hello from the KIBAN backend! 👋" });
});

app.use("/api/auth", authRoutes);
app.use("/api/lessons", lessonRoutes);

app.listen(3000);