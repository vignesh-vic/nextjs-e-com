import axiosHandler from "@/utils/axiosHandler";

export const CreateSearches = async (data) => {
  try {
    const response = await axiosHandler.post("/searches_record", {
      stockId: data?.stockId,
      variantId: data?.variantId,
      productName: data?.productName,
    });
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error CreateSearches:", error);
  }
};
