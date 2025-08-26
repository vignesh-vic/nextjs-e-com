import axiosHandler from "@/utils/axiosHandler";

export const createOrderApi = async (data) => {
  try {
    const response = await axiosHandler.post("/order", data);
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error at createOrder:", error);
  }
};

export const getOrders = async (id, data) => {
  try {
    const filteredData = Object.fromEntries(
      Object.entries(data || {}).filter(
        ([_, value]) => value !== undefined && value !== ""
      )
    );
    const params = new URLSearchParams(filteredData).toString();
    const response = await axiosHandler.get(
      params ? `/user_order?userId=${id}&${params}` : `/user_order?userId=${id}`
    );
    return response?.data;
  } catch (error) {
    console.error("Error at getOrders:", error);
  }
};


export const putOrderStatus = async (id, status, reason) => {
  try {
    const response = await axiosHandler.put("/order_status", {
      id,
      status,
      reason
    });
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error at AddAddress:", error);
  }
};
