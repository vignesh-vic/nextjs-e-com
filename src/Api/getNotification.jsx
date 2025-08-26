import axiosHandler from "@/utils/axiosHandler";

export const getNotifyApi = async () => {
    try {
        const response = await axiosHandler.get(`/notification`);
        const resData = response?.data;
        return resData;
    } catch (error) {
        console.error("Error at getNotification:", error);
    }
};

export const readNotifyApi = async (data) => {
    try {
        const response = await axiosHandler.put(`/notification`, { id: data.id, isRead: data.isRead });
        const resData = response?.data;
        return resData;
    } catch (error) {
        console.error("Error at readNotifyApi:", error);
    }
};
