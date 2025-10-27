import express from "express";
import * as orderHandler from "../handlers/orders";
import { verifyAuthToken } from "../middleware/auth";

const router = express.Router();

router.get("/", verifyAuthToken, orderHandler.index);
router.get("/:id", verifyAuthToken, orderHandler.show);
router.post("/", verifyAuthToken, orderHandler.create);
router.put("/:id", verifyAuthToken, orderHandler.update);
router.delete("/:id", verifyAuthToken, orderHandler.destroy);

export default router;
