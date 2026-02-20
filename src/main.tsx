import { createRoot } from "react-dom/client";
import App from "./components/App/App";
import { Toaster } from "react-hot-toast";
import "modern-normalize/modern-normalize.css";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <>
    <QueryClientProvider client={queryClient}>
    <App />
    <ReactQueryDevtools initialIsOpen={false} />
  </QueryClientProvider>
  <Toaster position="top-right" />
  </>,
);



