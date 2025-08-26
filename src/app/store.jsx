import { configureStore } from "@reduxjs/toolkit";
import cardReducer from "@/slices/cart/CartItemsSlice";
import userReducer from "@/slices/UserSlice";
import authReducer from "@/slices/authenticationSlice";
import searchReducer from "@/slices/searchResult/SearchProducts";
import addressReducer from "@/slices/AddressSlice";
import notificationReducer from "@/slices/NotificationSlice";


const store = configureStore({
  reducer: {
    cartItemsState: cardReducer,
    userState: userReducer,
    authState: authReducer,
    searchState: searchReducer,
    addressState: addressReducer,
    notifyState: notificationReducer,
  },
});

export default store;
