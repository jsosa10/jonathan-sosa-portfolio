import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24">
      <h1 className="display text-4xl">This page does not exist.</h1>
      <p className="mt-4 text-muted">
        The link may be old, or the address may have a typo.
      </p>
      <Link href="/" className="text-link mt-6 inline-block">
        Go to the home page
      </Link>
    </div>
  );
}
