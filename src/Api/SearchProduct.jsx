import axiosHandler from "@/utils/axiosHandler";

export const getSearchProduct = async (searchKey) => {
  try {
    const response = await axiosHandler.get(
      "/search_product?searchKey=" + searchKey
    );
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error fetching searchProducts:", error);
  }
};
