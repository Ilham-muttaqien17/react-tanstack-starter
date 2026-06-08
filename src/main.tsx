import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  createRouter as createTanStackRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import "./assets/styles/global.css";
import "@fontsource-variable/inter/wght.css";
import { routeTree } from "./routeTree.gen";

const queryClient = new QueryClient();

const router = createTanStackRouter({
  routeTree,
  context: {
    queryClient,
  },
  scrollRestoration: true,
  defaultPreload: "intent",
  defaultPreloadStaleTime: 0,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const rootElement = document.getElementById("app")!;

createRoot(rootElement).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>,
);
