import axiosHandler from "@/utils/axiosHandler";

export const getFeatureProducts = async (user) => {
  try {
    const response = await axiosHandler.get(
      `/feature_product?userId=${user?.id || null}`
    );
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error fetching featureProducts:", error);
  }
};
