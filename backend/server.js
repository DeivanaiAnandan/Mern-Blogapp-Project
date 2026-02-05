import dotenv from "dotenv";
dotenv.config();
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import express from "express";

import colors from "colors";
import morgan from "morgan";
import postRoutes from "./routes/postRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import { connectDB } from "./config/db.js";
import errorHandler from "./middleware/errorMiddleware.js";

// Handle ESM __dirname issue
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
connectDB();
const app = express();
// Parse JSON
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
//  Make uploaded images public
// app.use("/uploads", express.static("uploads"));
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// app.get('/',(req,res)=>{
//     res.send("Hello from server");
// });
//Routes
app.use("/api/posts", postRoutes);
app.use("/api/users", userRoutes);
// Error handling
app.use(errorHandler);
// Serve frontend
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "..", "frontend", "build")));

  app.get(/.*/, (req, res) =>
    res.sendFile(
      path.resolve(__dirname, "..", "frontend", "build", "index.html")
    )
  );
} else {
  app.get("/", (req, res) => res.send("API running"));
}

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running in ${process.env.NODE_ENV} mode and in port ${PORT}`.cyan
      .underline.bold
  );
});
