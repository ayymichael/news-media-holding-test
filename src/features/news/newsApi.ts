import { infiniteQueryOptions } from "@tanstack/react-query";
import apiFetch from "../../shared/api/api";
import type { NewsResponse } from "../../types/news";

const newsApi = {
  getNews: (skip = 0, limit = 10) =>
    apiFetch<NewsResponse>("/posts", {
      params: { skip, limit },
    }),

  getNewsInfiniteQueryOptions: (limit = 10) =>
    infiniteQueryOptions({
      queryKey: ["news-infinite", limit],
      queryFn: ({ pageParam }) => newsApi.getNews(Number(pageParam), limit),
      initialPageParam: 0,
      getNextPageParam: (lastPage) => {
        const nextSkip = lastPage.skip + lastPage.limit;
        return nextSkip < lastPage.total ? nextSkip : undefined;
      },
      retry: 0,
      staleTime: 60 * 1000,
    }),
};

export const { getNewsInfiniteQueryOptions } = newsApi;
