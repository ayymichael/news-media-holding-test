import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { NewsItem } from "../../types/news";

interface NewsState {
  posts: NewsItem[];
}

const initialState: NewsState = {
  posts: [],
};

export const slice = createSlice({
  name: "news",
  initialState,
  reducers: {
    setPosts: (state, action: PayloadAction<NewsItem[]>) => {
      state.posts = action.payload;
    },
  },
});

export const { setPosts } = slice.actions;
const newsReducer = slice.reducer;
export default newsReducer;
