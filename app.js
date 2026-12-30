import express from "express";
import { connect } from "./config/database.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(express.json());
app.use("/api/auth", authRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Khong tim thay duong dan" });
});

app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "JSON khong dung cu phap" });
  }
  console.error(error.message);
  res.status(500).json({ error: "Loi server" });
});

async function start() {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("Chua khai bao JWT_SECRET trong .env");
    }
    await connect();
    const port = process.env.PORT || 3000;
    app.listen(port, () => {
      console.log("Server dang chay tai http://localhost:" + port);
    });
  } catch (error) {
    console.error("Khong khoi dong duoc server:", error.message);
    process.exitCode = 1;
  }
}

start();
