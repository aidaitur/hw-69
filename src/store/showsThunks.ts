import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosApi from "../axiosApi";
import type {SearchShow, Show} from "../types";

export const fetchShows = createAsyncThunk<SearchShow[], string>(
    "shows/search",
    async (query) => {
        const response = await axiosApi.get<SearchShow[]>(
            `/search/shows?q=${query}`
        );
        return response.data;
    }
);

export const fetchShowById = createAsyncThunk<Show, string>(
    "shows/fetchById",
    async (id) => {
        const response = await axiosApi.get<Show>(`/shows/${id}`);
        return response.data;
    }
);
