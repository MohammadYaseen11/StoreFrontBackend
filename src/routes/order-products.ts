import express from "express";
import * as orderProductHandler from "../handlers/order-products";
import { verifyAuthToken } from "../middleware/auth";

const router = express.Router();

router.get("/", verifyAuthToken, orderProductHandler.index);
router.get("/:id", verifyAuthToken, orderProductHandler.show);
router.post("/", verifyAuthToken, orderProductHandler.create);
router.put("/:id", verifyAuthToken, orderProductHandler.update);
router.delete("/:id", verifyAuthToken, orderProductHandler.destroy);

export default router;
