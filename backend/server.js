import express from "express";
import cors from "cors";
import calcRoutes from "./routes/calcRoutes.js";

const app = express();

// Middleware
app.use(cors()); // ✅ enable cross-origin
app.use(express.json());

// Routes
app.use("/api/calc", calcRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});