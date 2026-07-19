import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center">
      <div className="text-center">
        <h1 className="text-8xl font-bold tracking-tighter text-charcoal">
          404
        </h1>
        <p className="mt-4 text-lg text-gray">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center rounded-full bg-charcoal px-6 py-3 text-sm font-medium text-white-pure transition-colors hover:bg-mint-dark"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
