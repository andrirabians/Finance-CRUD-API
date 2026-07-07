import {Router} from "express";
import FinanceController from "../controllers/FinanceListController"

const router = Router();

router.get("/api/finance-list", FinanceController.index)
router.post("/api/finance-list", FinanceController.create)
router.get("/api/finance-list/:id", FinanceController.show)
router.put("/api/finance-list/:id", FinanceController.update)
router.delete("/api/finance-list/:id", FinanceController.delete)

export default router