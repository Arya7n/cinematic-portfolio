import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center section-pad text-center">
      <p className="eyebrow text-accent">404</p>
      <h1 className="display mt-4 text-6xl">Page not found</h1>
      <Link href="/" className="mt-8 text-silver hover:text-accent">
        Return home
      </Link>
    </main>
  );
}
