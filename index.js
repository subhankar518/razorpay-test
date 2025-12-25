import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();

const port = 4000;

app.use(express.json());
app.use(express.urlencoded());
app.use(cors());

import { paymentRouter } from "./routes/payment.route.js";

app.use("/api/v1/payments", paymentRouter);

app.get("/", (req, res) => {
  res.send("Hellow world");
});

app.listen(port, () => {
  console.log(`app is running on port ${port}`);
});
