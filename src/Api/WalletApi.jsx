import axiosHandler from "@/utils/axiosHandler";

export const getUserWalletApi = async (user) => {
  try {
    const response = await axiosHandler.get(
      `/user_walletAmount?userId=${user?.id}`
    );
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error at get user_walletAmount:", error);
  }
};
