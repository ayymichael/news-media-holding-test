import { useInfiniteQuery } from "@tanstack/react-query";
import useAppDispatch from "../../../hooks/app-dispatch";
import { setPosts } from "../../../redux/news/reducer";
import { getNewsInfiniteQueryOptions } from "../newsApi";

export default function useGetNews(limit = 10) {
  const dispatch = useAppDispatch();

  const {
    data,
    isSuccess,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
    error,
  } = useInfiniteQuery({
    ...getNewsInfiniteQueryOptions(limit),
  });

  if (isSuccess) {
    const newPosts = data.pages.flatMap((page) => page.posts);
    dispatch(setPosts(newPosts));
  }
  const posts = data?.pages.flatMap((page) => page.posts) ?? [];

  return {
    posts,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
    error,
  };
}
