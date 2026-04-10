import express from "express";
import {
  createInspection,
  startInspection,
  submitInspection,
  generateReport,
} from "../controllers/inspection.controller.js";

import { auth } from "../../../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/create", auth, createInspection);
router.patch("/start/:id", auth, startInspection);
router.post("/submit/:id", auth, submitInspection);
router.post("/report/:id", auth, generateReport);

export default router;