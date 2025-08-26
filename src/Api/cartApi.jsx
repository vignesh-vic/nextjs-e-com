import axiosHandler from "@/utils/axiosHandler";


export const addtoCartApi = async (localData, data) => {
  try {
    const response = await axiosHandler.post("/cart", {
      userId: `${localData.id}`,
      userName: localData.userName,
      phone: localData.phone,
      email: data.email,
      stockId: `${data.id}`,
      qty: `${data.qty}`,
      vendorId: data.vendorId,
      variantId: data.variantId,
      couponCode: data.couponCode,
    });

    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error at AddToCart:", error);
  }
};



export const getCartItems = async (id) => {
  try {
    const response = await axiosHandler.get("/cart?userId=" + id);
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error fetching CartItems:", error);
  }
};


export const updateQty = async (data) => {
  try {
    const response = await axiosHandler.put("/cart", data);
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error at updateQty:", error);
  }
};



export const removeCartItem = async (data) => {
  try {
    const response = await axiosHandler.delete(
      "/cart?userId=" +
      data.userId +
      "&&cartId=" +
      data.stockId +
      "&&variantId=" +
      data.variantId
    );
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error deleteCartItem:", error);
  }
};
