import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { ConfigProvider } from "antd";
import NewsPage from "./pages/News/NewsPage";
import QueryProvider from "./shared/api/react-query/query-client-provider";
import { Provider } from "react-redux";
import { store } from "./redux/store";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <ConfigProvider>
        <QueryProvider>
          <NewsPage />
        </QueryProvider>
      </ConfigProvider>
    </Provider>
  </StrictMode>
);
