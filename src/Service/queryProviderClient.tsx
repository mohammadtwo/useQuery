import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchInterval: 60 * 1000,
      refetchOnWindowFocus: true,
      staleTime: 60 * 1000,
      gcTime: 10 * 60 * 1000,
    },
  },
});
function QueryProvider({ children }: PropsWithChildren){
return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
};
export default QueryProvider;