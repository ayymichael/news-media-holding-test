import { Card, Tag } from "antd";
import type { NewsItem } from "../../../types/news";

interface NewsCardProps {
  post: NewsItem;
}

export const NewsCard = ({ post }: NewsCardProps) => {
  return (
    <Card title={post.title} style={{ marginBottom: 16 }}>
      <div
        style={{
          overflow: "hidden",
          display: "-webkit-box",
          WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical",
        }}
      >
        {post.body}
      </div>
      <div style={{ marginTop: 8 }}>
        {post.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
      <div style={{ marginTop: 8 }}>
        👍 {post.reactions.likes} 👎 {post.reactions.dislikes}
      </div>
    </Card>
  );
};
