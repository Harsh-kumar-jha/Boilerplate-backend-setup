import { Router } from "express";
import rootController from "../controllers/root.controller.js";
import rateLimit from "../middlewares/rateLimit.js";

const router: Router = Router();

router.use(rateLimit);
router.route("/self").get(rootController.self);
router.route("/health").get(rootController.health);

export default router;
