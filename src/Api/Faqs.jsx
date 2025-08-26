import axiosHandler from "@/utils/axiosHandler";

export const faqs = async () => {
  try {
    const response = await axiosHandler.get("/faq_category");
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error For Faq:", error);
  }
};
