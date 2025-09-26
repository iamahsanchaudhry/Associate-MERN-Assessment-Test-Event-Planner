import express from "express";
import dotenv from "dotenv";
import connectDB from "./database/db.js";
import cors from "cors";

// Routes
import eventRoutes from "./routes/event.route.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors({origin:'http://localhost:5173'})) // allow frontend requests
app.use(express.json()); // parse JSON request bodies

// Routes
app.use("/api/v1/event", eventRoutes);

// Database connection
connectDB();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
