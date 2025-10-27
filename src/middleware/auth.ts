import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/user";

const tokenSecret = process.env.TOKEN_SECRET || "your-secret-token";

export const verifyAuthToken = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const authorizationHeader = req.headers.authorization;
    const token = authorizationHeader?.split(" ")[1];

    if (!token) {
      res.status(401).json("Access denied. No token provided");
      return;
    }

    const decoded = jwt.verify(token, tokenSecret) as User;
    res.locals.user = decoded;
    next();
  } catch (err) {
    res.status(401).json("Invalid token");
  }
};

export const generateToken = (user: User): string => {
  return jwt.sign({ id: user.id, username: user.username }, tokenSecret, {
    expiresIn: "7d",
  });
};
