import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  // Token can be in Authorization: Bearer <token> or cookie "token"
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : (req.cookies?.token || null);
  if (!token) return res.status(401).json({ message: "No token, unauthorized" });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET );
    req.user = { id: payload.id };
    next();
  } catch (e) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
