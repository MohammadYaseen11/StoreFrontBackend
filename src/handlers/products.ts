import { Request, Response } from "express";
import { ProductModel } from "../models/product";

const productModel = new ProductModel();

export const index = async (_req: Request, res: Response): Promise<void> => {
  try {
    const products = await productModel.index();
    res.json(products);
  } catch (err) {
    res.status(400).json(err);
  }
};

export const show = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = parseInt(req.params.id as string);
    const product = await productModel.show(id);
    res.json(product);
  } catch (err) {
    res.status(400).json(err);
  }
};

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await productModel.create(req.body);
    res.json(product);
  } catch (err) {
    res.status(400).json(err);
  }
};

export const update = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = parseInt(req.params.id as string);
    const product = await productModel.update(id, req.body);
    res.json(product);
  } catch (err) {
    res.status(400).json(err);
  }
};

export const destroy = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = parseInt(req.params.id as string);
    const product = await productModel.delete(id);
    res.json(product);
  } catch (err) {
    res.status(400).json(err);
  }
};
