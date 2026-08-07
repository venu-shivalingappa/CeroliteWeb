import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-display text-3xl font-extrabold text-stone-900">Page Not Found</h1>
      <p className="mt-3 text-stone-600">The page you&rsquo;re looking for doesn&rsquo;t exist.</p>
      <Link href="/" className="btn-primary mt-8">
        Back to Home
      </Link>
    </section>
  );
}
