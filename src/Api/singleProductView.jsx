import axiosHandler from "@/utils/axiosHandler";

export const getSingleProductView = async (id, variantId, user) => {
  try {
    const response = await axiosHandler.get(
      `/single_product?id=${id}&variantId=${variantId}&userId=${user?.id}`
    );
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error get getSingleProduct:", error);
  }
};
