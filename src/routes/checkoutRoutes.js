import { Router } from "express";

import { exigirAutenticacao } from "../middlewares/exigirAutenticacao.js";
import { validarCheckout } from "../middlewares/validarCheckout.js";
import * as checkoutController from "../controllers/checkoutController.js";

const router = Router();

router.post("/", exigirAutenticacao, validarCheckout, checkoutController.finalizar);

export default router;
