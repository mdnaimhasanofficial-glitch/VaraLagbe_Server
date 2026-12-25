import { Router } from "express";
import { loginUser, register } from "./auth.controller.js";

const router = Router();

router.post("/register", register);
router.post("/login", loginUser);

export default router;