export interface Reactions {
  likes: number;
  dislikes: number;
}

export interface NewsItem {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: Reactions;
  views: number;
  userId: number;
}

export interface NewsResponse {
  posts: NewsItem[];
  total: number;
  skip: number;
  limit: number;
}
