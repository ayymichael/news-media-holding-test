import type { AppState } from "../store";

export const newsSelector = (state: AppState) => state.news.posts;
