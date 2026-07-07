import { Router } from "express";
import { index as healthCheckIndex } from "../controllers/HealthCheckController";

const router = Router();


router.get("/api/health-check", healthCheckIndex )

export default router