import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    user: null,
    userAmount: 0

};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser(state, action) {
            state.user = action.payload;
        },
        clearUser(state) {
            state.user = null;
        },
        storeUserAmount(state, action) {
            state.userAmount = action.payload
        }

    },
});

export const { setUser, clearUser, storeUserAmount } = userSlice.actions;

export default userSlice.reducer;
