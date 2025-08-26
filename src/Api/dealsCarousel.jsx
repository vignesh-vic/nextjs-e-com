import axiosHandler from "@/utils/axiosHandler";

export const getDealsData = async () => {
  try {
    const response = await axiosHandler.get("/deal_product");
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error fetching deals:", error);
  }
};
