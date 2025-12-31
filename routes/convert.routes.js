import { Router } from "express";
import { convertM3U8 } from "../controllers/convert.controller.js";

const router = Router();

router.post("/", convertM3U8);

export default router;
