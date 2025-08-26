import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
    cartItems: [],
    couponData: null,
    stockCoupon: null,
    isCartLoading: false

}

const cartSlice = createSlice({
    name: 'cartItems',
    initialState,
    reducers: {
        getCartSlice: (state, action) => {
            state.cartItems = [...action.payload]
        },
        isCartToggleLoad: (state, action) => {
            state.isCartLoading = action.payload

        },
        addTocart: (state, action) => {
            const existingItem = state.cartItems.find(item => item.id === action.payload.id);
            if (!existingItem) {
                state.cartItems = [action.payload, ...state.cartItems];
            }
        },
        removeToCart: (state, action) => {
            const removeCart = state.cartItems.filter((data) => data?.id !== action.payload)
            state.cartItems = [...removeCart];
        },
        removeItem: (state, action) => {
            const removeCart = state.cartItems.filter((data) => data?.stockId !== action.payload)
            state.cartItems = [...removeCart];
        },
        resetCart: (state) => {
            state.cartItems = []

        },
        toggleCartQty: (state, action) => {
            state.cartItems = state.cartItems.map((data) =>
                data.id === action.payload.id
                    ? { ...data, qty: parseInt(data.qty) + action.payload.value }
                    : data
            );
        },

        applyCoupon: (state, action) => {
            state.couponData = action.payload
        },

        stockApplyCoupon: (state, action) => {
            state.stockCoupon = action.payload
            state.cartItems = state.cartItems.map((data) => data.stockId == action.payload.id ? { ...data, userPrice: Number(data.userPrice) - Number(action.payload.value) } : data)

        },
        resetCoupon: (state, action) => {
            state.couponData = null
        }


    }

})


const { actions, reducer } = cartSlice;

export const { addTocart, removeToCart, resetCart, toggleCartQty, getCartSlice, isCartToggleLoad, removeItem, applyCoupon, stockApplyCoupon, resetCoupon } = actions;


export default reducer