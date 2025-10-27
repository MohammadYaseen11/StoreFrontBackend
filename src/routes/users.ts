import express from "express";
import * as userHandler from "../handlers/users";
import { verifyAuthToken } from "../middleware/auth";

const router = express.Router();

router.get("/:id", verifyAuthToken, userHandler.show);
router.get("/", verifyAuthToken, userHandler.index);
router.post("/", userHandler.create);
router.post("/authenticate", userHandler.authenticate);

export default router;
