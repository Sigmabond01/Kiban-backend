import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import connectDb from "./db.js";
import authRoutes from "./routes/authRoutes.js";
import lessonRoutes from "./routes/lessonRoutes.js";

const app = express();
await connectDb();

const PORT = process.env.PORT || 5000;

const corsOptions = {
  origin: ["http://localhost:5173", "https://kiban-one.vercel.app"],
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

app.get('/api', (req, res) => {
  res.json({ message: "Hello from the KIBAN backend! 👋" });
});

app.use("/api/auth", authRoutes);
app.use("/api/lessons", lessonRoutes);

app.listen(PORT, () => console.log(`Server running on ${PORT}`));
