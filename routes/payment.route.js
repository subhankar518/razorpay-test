import {
  createOrder,
  verifyPayments,
} from "../controllers/payment.controller.js";
import { Router } from "express";

const paymentRouter = Router();

paymentRouter.post("/createOrder", createOrder);
paymentRouter.post("/verifyPayments", verifyPayments);

export { paymentRouter };
