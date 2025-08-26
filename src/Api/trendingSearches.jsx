import axiosHandler from "@/utils/axiosHandler";

export const getTrendingSearchsApi = async () => {
  try {
    const response = await axiosHandler.get("/searches");
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error fetching trendSeachApi:", error);
  }
};
