import axiosHandler from "@/utils/axiosHandler";

export const realatedProduct = async () => {
  try {
    const response = await axiosHandler.post("/subcat_product");
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error fetching realatedProduct:", error);
  }
};

export const getRelatedProducts = async (subcategoryId, user) => {
  try {
    const response = await axiosHandler.get(
      `/related_product?subcategoryId=${subcategoryId}&userId=${user?.id}`
    );
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error get Related Products:", error);
  }
};
