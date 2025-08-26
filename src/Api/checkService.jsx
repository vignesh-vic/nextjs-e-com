import axiosHandler from "@/utils/axiosHandler";

export const checkAvailabeLocation = async (data) => {
  try {
    const response = await axiosHandler.get(
      `/available_pincode?pincode=${data}`
    );
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error fetching pincode:", error);
  }
};
