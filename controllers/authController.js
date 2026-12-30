import * as auth from "../services/authService.js";

async function register(req, res) {
  const email = req.body.email.trim();
  const password = req.body.password.trim();
  const user = await auth.register(email, password);
  if (!user) {
    return res.status(409).json({ error: "Email da dang ky" });
  }
  res.status(201).json(user);
}

async function login(req, res) {
  const email = req.body.email.trim();
  const password = req.body.password.trim();
  const result = await auth.login(email, password);
  if (!result) {
    return res.status(401).json({ error: "Sai email hoac password" });
  }
  res.json(result);
}

function me(req, res) {
  res.json(req.user);
}

function logout(req, res) {
  // Client xoa token sau khi nhan duoc phan hoi nay.
  res.status(204).end();
}

export { register, login, logout, me };
