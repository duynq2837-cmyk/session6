import jwt from "jsonwebtoken";
import { findUser } from "../services/authService.js";

async function requireUser(req, res, next) {
  const header = req.get("Authorization") || "";
  if (!header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Thieu Bearer token" });
  }

  const token = header.slice(7).trim();
  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
  } catch (error) {
    return res.status(401).json({ error: "Token sai hoac het han" });
  }

  const user = await findUser(payload.sub);
  if (!user) {
    return res.status(401).json({ error: "Tai khoan khong ton tai" });
  }
  req.user = user;
  next();
}

export default requireUser;
