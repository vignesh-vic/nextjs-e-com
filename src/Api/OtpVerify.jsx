import axiosHandler from "@/utils/axiosHandler";

export const verifyOtpApi = async (phone) => {
  try {
    const response = await axiosHandler.post("/user_login_otp", {
      phone,
    });
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error at verifyOtp:", error);
  }
};
