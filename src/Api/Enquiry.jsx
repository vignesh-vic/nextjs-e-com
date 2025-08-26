import axiosHandler from "@/utils/axiosHandler";

export const enquiryForm = async (data) => {
    try {
        const response = await axiosHandler.post("/product_enquiry", {
           
            ...data,
        });
        const resData = response?.data;
        return resData;
    } catch (error) {
        console.error("Error at AddAddress:", error);
    }
};
