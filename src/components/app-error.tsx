import { Link, type ErrorComponentProps } from "@tanstack/react-router";
import { Button } from "./ui/button";

export function AppError({ error, reset }: ErrorComponentProps) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
      <div>
        <h1 className="text-3xl font-bold">Something went wrong</h1>
        <p className="mt-2 text-muted-foreground">
          An unexpected error occurred while loading this page.
        </p>
      </div>

      {import.meta.env.DEV && (
        <pre className="max-w-3xl overflow-auto rounded-md border p-4 text-left text-sm">
          {error.message}
          {"\n"}
          {error.stack}
        </pre>
      )}

      <div className="flex gap-2">
        <Button onClick={() => reset()}>Try Again</Button>

        <Button asChild variant="outline">
          <Link to="/">Go Home</Link>
        </Button>
      </div>
    </div>
  );
}
