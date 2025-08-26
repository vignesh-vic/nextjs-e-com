import axiosHandler from "@/utils/axiosHandler";

export const getCategories = async () => {
  try {
    const response = await axiosHandler.get("/all_categories");
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error fetching categories:", error);
  }
};

export const subCategory = async (id) => {
  try {
    const response = await axiosHandler.get("/subcategories?categoryId=" + id);
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error fetching subcategories:", error);
  }
};

export const subCategoryStock = async (id) => {
  try {
    const response = await axiosHandler.get("/all_product?subcategoryId=" + id);
    const resData = response?.data;
    return resData;
  } catch (error) {
    console.error("Error fetching subCategoryStock:", error);
  }
};
