import axiosHandler from "@/utils/axiosHandler";

export const addAddress = async (data) => {
  try {
    const response = await axiosHandler.post("/address", {
      userId: `${data.id}`,
      ...data,
    });
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error at AddAddress:", error);
  }
};

export const getAddress = async (id) => {
  try {
    const response = await axiosHandler.get(`/address?userId=${id}`);
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error at getAddress:", error);
  }
};


export const deleteAddressApi = async (id) => {
  try {
    const response = await axiosHandler.delete(`/address?id=${id}`);
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error at deleteAddresApi :", error);
  }
};


export const getPlaceOrderAdd = async (id) => {
  try {
    const response = await axiosHandler.get(`/address?id=${id}`);
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error at getAddress:", error);
  }
};
