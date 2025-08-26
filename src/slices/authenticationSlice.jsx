import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    isModalOpen: false,
    isLogin: false,
    isOtpPage: false,
    isOtpModel: false,

};



const authenticationSlice = createSlice({
    name: 'Auth',
    initialState,
    reducers: {
        setIsModel(state, action) {
            state.isModalOpen = action.payload;
        },
        setIsLogin(state, action) {
            state.isLogin = action.payload;
        },
        setIsOtpPage(state, action) {
            state.isOtpPage = action.payload
        },
        setIsOtpModel(state, action) {
            state.isOtpModel = action.payload
        },

    },
});

export const { setIsModel, setIsLogin, setIsOtpPage, setIsOtpModel } = authenticationSlice.actions;

export default authenticationSlice.reducer;
