import { getSearchProduct } from '@/Api/SearchProduct';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Initial state for the search slice
const initialState = {
    globalSearch: [],
    searchQuery: '',
    loading: false,
    error: null
};

export const fetchSearchResults = createAsyncThunk(
    'search/fetchSearchResults',
    async (query, { rejectWithValue }) => {
        try {
            const response = await getSearchProduct(query);

            return response?.data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

// Slice definition
const searchSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload;
        },
        resetSearch: (state) => {
            state.globalSearch = [];
            state.searchQuery = '';
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchSearchResults.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchSearchResults.fulfilled, (state, action) => {
                state.loading = false;
                state.globalSearch = action.payload;
            })
            .addCase(fetchSearchResults.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { setSearchQuery, resetSearch } = searchSlice.actions;

export default searchSlice.reducer;
