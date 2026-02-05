import { Router } from "express";

const router = Router();

router.get('/', function(req, res, next) {
    res.status(200).json({ok: true, message: 'respond with a resource'})
});

export default router;