import { Request, Response } from "express";
import { OrderModel } from "../models/order";

const orderModel = new OrderModel();

export const index = async (_req: Request, res: Response): Promise<void> => {
  try {
    const orders = await orderModel.index();
    res.json(orders);
  } catch (err) {
    res.status(400).json(err);
  }
};

export const show = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = parseInt(req.params.id as string);
    const order = await orderModel.show(id);
    res.json(order);
  } catch (err) {
    res.status(400).json(err);
  }
};

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    const order = await orderModel.create(req.body);
    res.json(order);
  } catch (err) {
    res.status(400).json(err);
  }
};

export const update = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = parseInt(req.params.id as string);
    const order = await orderModel.update(id, req.body.status);
    res.json(order);
  } catch (err) {
    res.status(400).json(err);
  }
};

export const destroy = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = parseInt(req.params.id as string);
    const order = await orderModel.delete(id);
    res.json(order);
  } catch (err) {
    res.status(400).json(err);
  }
};
