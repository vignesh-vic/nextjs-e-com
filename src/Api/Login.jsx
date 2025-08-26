import axiosHandler from "@/utils/axiosHandler";

export const loginApi = async (data) => {
  
  try {
    const response = await axiosHandler.post("/user_login", {
      phone: data.phone,
      password: data.password,
      otp: data.otp, 
      requestid: data.requestid
    });
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error at login:", error);
  }
};

export const getUserInfo = async (id) => {
  try {
    const response = await axiosHandler.get(
      `/user_profile?session_token=${id}`
    );
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error at getUserInfo:", error);
  }
};
