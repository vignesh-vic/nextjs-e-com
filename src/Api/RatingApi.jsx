import axiosHandler from "@/utils/axiosHandler";

export const addReviews = async (data) => {
  try {
    const response = await axiosHandler.post("/rating", data);
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error at addReviews:", error);
  }
};
