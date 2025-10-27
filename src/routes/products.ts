import express from "express";
import * as productHandler from "../handlers/products";
import { verifyAuthToken } from "../middleware/auth";

const router = express.Router();

router.get("/", productHandler.index);
router.get("/:id", productHandler.show);
router.post("/", verifyAuthToken, productHandler.create);
router.put("/:id", verifyAuthToken, productHandler.update);
router.delete("/:id", verifyAuthToken, productHandler.destroy);

export default router;
