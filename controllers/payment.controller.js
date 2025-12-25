import { createRazorpayInstance } from "../config/razorpay.config.js";
import crypto from "crypto";

const razorpayInstance = createRazorpayInstance();

const createOrder = async (req, res) => {
  // amount and other details needs to fetch from db vai id
  const { courseId, amount, customerId, orderId } = req.body;

  // validation check is needed

  const options = {
    amount: amount * 100,
    currency: "INR",
    receipt: `${courseId}-${customerId}-${orderId}-receipt`,
  };

  try {
    razorpayInstance.orders.create(options, (err, order) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Something went wrong !",
        });
      }

      return res.status(200).json(order);
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong !",
    });
  }
};

const verifyPayments = async (req, res) => {
  const { orderId, paymentId, signature } = req.body;

  // validation check is needed

  const secret = process.env.RAZORPAY_KEY_SECRET;

  const hmac = crypto.createHmac("sha256", secret);
  hmac.update(orderId + "|" + paymentId);

  const generateSignature = hmac.digest("hex");

  if (generateSignature === signature) {
    // if db call or any operation needed we can do it here
    return res.status(200).json({
      success: true,
      message: "Payment Verified",
    });
  } else {
    return res.status(500).json({
      success: false,
      message: "Payment not verified !",
    });
  }
};

export { createOrder, verifyPayments };
