import axiosHandler from "@/utils/axiosHandler";

export const registerApi = async (formData) => {
  try {
    const response = await axiosHandler.post("/user_register", formData);
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error fetching deals:", error);
  }
};
