import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import blogRoutes from "./routes/blogRoutes";
import path from "path";
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/blogs", blogRoutes);
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));
// MongoDB Connection
mongoose
  .connect("mongodb://localhost:27017/blog")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("DB Error:", err));

// Start Server
app.listen(5000, () => {
  console.log("✅ Server running on port 5000");
});
