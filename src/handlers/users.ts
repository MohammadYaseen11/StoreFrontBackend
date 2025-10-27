import { Request, Response } from "express";
import { UserModel } from "../models/user";
import { generateToken } from "../middleware/auth";

const userModel = new UserModel();

export const index = async (_req: Request, res: Response): Promise<void> => {
  try {
    const users = await userModel.index();
    res.json(users);
  } catch (err) {
    res.status(400).json(err);
  }
};

export const show = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = parseInt(req.params.id as string);
    const user = await userModel.show(id);
    res.json(user);
  } catch (err) {
    res.status(400).json(err);
  }
};

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await userModel.create(req.body);
    const token = generateToken(user as any);
    res.json({ ...user, token });
  } catch (err) {
    res.status(400).json(err);
  }
};

export const authenticate = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { username, password } = req.body;
    const user = await userModel.authenticate(username, password);

    if (user) {
      const token = generateToken(user as any);
      res.json({ ...user, token });
    } else {
      res.status(401).json("Invalid credentials");
    }
  } catch (err) {
    res.status(400).json(err);
  }
};
