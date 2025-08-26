import axiosHandler from "@/utils/axiosHandler";

export const addWishList = async (data) => {
  try {
    const response = await axiosHandler.post("/wishlist", {
      userId: data.id,
      stockId: data.stockId,
      isWishlist: data.isWishlist,
    });
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error addWishList:", error);
  }
};

export const getWishListApi = async (id) => {
  try {
    const response = await axiosHandler.get("/wishlist?userId=" + id);
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error at getWishListApi:", error);
  }
};

