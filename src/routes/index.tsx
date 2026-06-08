import { createPageTitle } from "#/lib/helpers";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [{ title: createPageTitle("Main Page") }],
  }),
});

function Index() {
  return (
    <div className="flex flex-col items-center justify-center h-dvh">
      <span className="font-semibold text-4xl transition-all hover:scale-105 select-none">
        Welcome to Main Page
      </span>
    </div>
  );
}
