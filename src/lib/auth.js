
import jwt from "jsonwebtoken";
import User from "@/models/User";
const JWT_SECRET = process.env.JWT_SECRET || "troque_este_seguro";

export function signToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (e) {
    return null;
  }
}

export async function getUserFromToken(token) {
  const decoded = verifyToken(token);
  if (!decoded?.id) return null;
  await import("@/lib/dbConnect").then(m=>m.default());
  return User.findById(decoded.id).select("-password");
}
