import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="text-8xl font-bold text-primary">
        404
      </h1>

      <h2 className="mt-4 text-3xl">
        Page Not Found
      </h2>

      <p className="mt-4 text-muted">
        The requested page could not be found.
      </p>

      <Link
        href="/"
        className="mt-6 bg-primary px-6 py-3 text-white"
      >
        Back to Home
      </Link>
    </div>
  );
}