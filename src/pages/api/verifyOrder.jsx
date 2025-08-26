import crypto from "crypto";

const generatedSignature = (razorpayOrderId, razorpayPaymentId) => {
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    const sig = crypto
        .createHmac("sha256", keySecret)
        .update(razorpayOrderId + "|" + razorpayPaymentId)
        .digest("hex");
    return sig;
};

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ message: "Method Not Allowed" });
    }

    try {
        const { orderId, razorpayPaymentId, razorpaySignature } = req.body;

        const signature = generatedSignature(orderId, razorpayPaymentId);
        if (signature !== razorpaySignature) {
            return res
                .status(400)
                .json({ message: "Payment verification failed", isOk: false });
        }

        // You can add logic here (e.g., update database for order/payment)
        return res
            .status(200)
            .json({ message: "Payment verified successfully", isOk: true });
    } catch (error) {
        console.error("Error in payment verification:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}
