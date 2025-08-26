import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    Notification: [],
    unReadCount:[],
    isLoading: false

};

const NotifySlice = createSlice({
    name: 'Notification',
    initialState,
    reducers: {
        setNotify(state, action) {
            const existingItem = state.Notification.find(item => item.id === action.payload.id);
            if (!existingItem) {
                state.Notification = [...action.payload];
            }
        },
        setUnreadCount(state, action) {
            const existingItem = state.unReadCount.find(item => item.id === action.payload.id);
            if (!existingItem) {
                state.unReadCount = [...action.payload];
            }
        },
      
        clearNotify(state) {
            state.Notification = [];
        },


    },
});

export const { setNotify, clearNotify, setUnreadCount } = NotifySlice.actions;

export default NotifySlice.reducer;
