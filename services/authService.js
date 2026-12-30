import jwt from "jsonwebtoken";
import User from "../models/User.js";

function publicUser(user) {
  return { id: user._id, email: user.email, role: user.role };
}

async function register(email, password) {
  const oldUser = await User.findOne({ email: email });
  if (oldUser) {
    return null;
  }
  const user = await User.create({ email: email, password: password, role: "member" });
  return publicUser(user);
}

async function login(email, password) {
  const user = await User.findOne({ email: email });
  if (!user || user.password !== password) {
    return null;
  }
  const token = jwt.sign({}, process.env.JWT_SECRET, {
    subject: user._id,
    algorithm: "HS256",
    expiresIn: "1h"
  });
  return { token: token, user: publicUser(user) };
}

async function findUser(id) {
  const user = await User.findById(id);
  if (!user) {
    return null;
  }
  return publicUser(user);
}

export { register, login, findUser };
