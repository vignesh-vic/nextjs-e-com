import axiosHandler from "@/utils/axiosHandler";

export const getBanners = async () => {
  try {
    const response = await axiosHandler.get("/banner");
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error fetching banners:", error);
  }
};
