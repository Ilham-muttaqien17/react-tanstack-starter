import { Link } from "@tanstack/react-router";
import { Button } from "./ui/button";

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-dvh gap-4">
      <h1 className="text-6xl font-bold">404</h1>
      <span className="font-semibold text-3xl transition-all hover:scale-105 select-none">
        Oops, page not found!
      </span>
      <Button asChild variant="outline" className="mt-6">
        <Link to="/">Go Home</Link>
      </Button>
    </div>
  );
}
