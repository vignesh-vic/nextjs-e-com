import axiosHandler from "@/utils/axiosHandler";

export const getTrendingCategory = async () => {
  try {
    const response = await axiosHandler.get("/trending_subcat");
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error get trendingCategory:", error);
  }
};
