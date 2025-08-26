import axiosHandler from "@/utils/axiosHandler";

export const ContactForm = async (data) => {
  try {
    const response = await axiosHandler.post("/contactus", {
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      email: data.email,
      message: data.message,
    });
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error at Contact:", error);
  }
};
