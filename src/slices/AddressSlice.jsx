import { addAddress } from '@/Api/AddressApi';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Initial state for the search slice
const initialState = {
    getAddressState: null,
    loading: false,
    error: null
};

export const addUserAddress = createAsyncThunk(
    'search/addUserAddress',
    async (data, { rejectWithValue }) => {
        try {
            const res = await addAddress(data);
            return res.data

        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const addressSlice = createSlice({
    name: 'address',
    initialState,
    reducers: {
        setAddress: (state, action) => {
            if (Array.isArray(action.payload)) {
                state.getAddressState = [...action.payload]
            } else {
                state.getAddressState.unshift(action.payload);
            }

        },
        deleteAddressSlice: (state, action) => {
            state.getAddressState = [...action.payload]

        },
        editAddress: (state, action) => {
            state.getAddressState = state.getAddressState.map((data) =>
                data.id === action.payload.id ? { ...action.payload } : data
            );
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(addUserAddress.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addUserAddress.fulfilled, (state, action) => {
                state.loading = false;
                state.getAddressState.unshift(action.payload);;
            })
            .addCase(addUserAddress.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { setAddress, deleteAddressSlice, editAddress } = addressSlice.actions;

export default addressSlice.reducer;
