import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <main className="page-wrap py-12">
      <h1 className="mb-4 text-3xl font-bold">Home</h1>
      <p className="mb-4 text-lg">
        This is an example of a page that is loaded asynchronously. It is not
        included in the main bundle, but is instead loaded on demand when the
        user navigates to the / route.
      </p>
    </main>
  );
}
