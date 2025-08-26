import axiosHandler from "@/utils/axiosHandler";

export const getSingleCategories = async (id, user) => {
  try {
    const response = await axiosHandler.get(
      `/all_product?categoryId=${id}&userId=${user?.id}`
    );
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error fetching singleCategory:", error);
  }
};
