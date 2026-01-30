import { createSlice } from "@reduxjs/toolkit";
import type {Show, SearchShow} from "../types";
import type {RootState} from "../app/store";
import { fetchShows, fetchShowById } from "./showsThunks";

interface ShowsState {
    searchResults: SearchShow[];
    selectedShow: Show | null;
    loading: boolean;
}

const initialState: ShowsState = {
    searchResults: [],
    selectedShow: null,
    loading: false,
};

const showsSlice = createSlice({
    name: "shows",
    initialState,
    reducers: {
        clearResults: (state) => {
            state.searchResults = [];
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchShows.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchShows.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.searchResults = payload;
            })
            .addCase(fetchShows.rejected, (state) => {
                state.loading = false;
            });

        builder.addCase(fetchShowById.fulfilled, (state, { payload }) => {
            state.selectedShow = payload;
        });
    },
});

export const showsReducer = showsSlice.reducer;
export const { clearResults } = showsSlice.actions;

export const selectSearchResults = (state: RootState) =>
    state.shows.searchResults;
export const selectShow = (state: RootState) => state.shows.selectedShow;
export const selectLoading = (state: RootState) => state.shows.loading;
