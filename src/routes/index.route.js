import { Router } from "express";
import { apiValidate, formToken, home, ipn } from "../controllers/index.controller.js";

const router = Router();

router.get('/', home)
router.post('/formToken', formToken)
router.post('/validate', apiValidate)
router.post('/ipn', ipn)

export default router;