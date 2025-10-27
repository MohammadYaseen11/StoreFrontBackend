import { Request, Response } from "express";
import { OrderProductModel } from "../models/order-product";

const orderProductModel = new OrderProductModel();

export const index = async (_req: Request, res: Response): Promise<void> => {
  try {
    const orderProducts = await orderProductModel.index();
    res.json(orderProducts);
  } catch (err) {
    res.status(400).json(err);
  }
};

export const show = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = parseInt(req.params.id as string);
    const orderProduct = await orderProductModel.show(id);
    res.json(orderProduct);
  } catch (err) {
    res.status(400).json(err);
  }
};

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    const orderProduct = await orderProductModel.create(req.body);
    res.json(orderProduct);
  } catch (err) {
    res.status(400).json(err);
  }
};

export const update = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = parseInt(req.params.id as string);
    const orderProduct = await orderProductModel.update(id, req.body);
    res.json(orderProduct);
  } catch (err) {
    res.status(400).json(err);
  }
};

export const destroy = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = parseInt(req.params.id as string);
    const orderProduct = await orderProductModel.delete(id);
    res.json(orderProduct);
  } catch (err) {
    res.status(400).json(err);
  }
};
