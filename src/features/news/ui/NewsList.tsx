import { List, Spin } from "antd";
import { useEffect, useRef } from "react";
import useGetNews from "../_vm/use-get-news";
import { NewsCard } from "./NewsCard";

export default function NewsList() {
  const {
    posts,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
    error,
  } = useGetNews();

  const loaderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!loaderRef.current || !hasNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 1 }
    );

    observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (status === "pending" && posts.length === 0) {
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: 24 }}>
        <Spin />
      </div>
    );
  }

  if (status === "error" && error instanceof Error) {
    return (
      <div style={{ color: "red", padding: 24 }}>Ошибка: {error.message}</div>
    );
  }

  return (
    <>
      <List
        grid={{ gutter: 16, column: 1 }}
        dataSource={posts}
        renderItem={(item) => (
          <List.Item key={item.id}>
            <NewsCard post={item} />
          </List.Item>
        )}
      />
      <div
        ref={loaderRef}
        style={{ display: "flex", justifyContent: "center", padding: 16 }}
      >
        {isFetchingNextPage && <Spin />}
      </div>
    </>
  );
}
