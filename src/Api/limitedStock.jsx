import axiosHandler from "@/utils/axiosHandler";

export const getLimitedStock = async (subcategoryId, user) => {
  try {
    const response = await axiosHandler.get(
      `/limited_product?subcategoryId=${subcategoryId}&userId=${
        user?.id || null
      }`
    );
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error get limitedStock:", error);
  }
};

export const getSubCategories = async () => {
  try {
    const response = await axiosHandler.get("/subcategories");
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error get limitedStock:", error);
  }
};
