import NewsList from "../../features/news/ui/NewsList";

export default function NewsPage() {
  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "16px" }}>
      <h1>Лента новостей</h1>
      <NewsList />
    </div>
  );
}
