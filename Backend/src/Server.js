import express from "express";
import router from "./routes/api.js";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";
import path from "path";
connectDB();
dotenv.config();
const __dirname = path.resolve();
const app = express();
app.use(express.json());
if (process.env.NODE_ENV !== "production") {
  app.use(cors({ origin: "http://localhost:5173" }));
}

const Router = router;
const PORT = process.env.PORT || 5001;
app.use("/", Router);
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../Frontend/dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../Frontend/dist", "index.html"));
  });
}
app.listen(PORT, () => {
  console.log("server run on http://localhost:5001");
});
