import Link from "next/link";

export default function NotFound() {
    return (
        <section className="py-12">
            <h1 className="text-3xl font-bold text-gray-900">
                Page not found
            </h1>
            <p className="mt-4 text-gray-600">
                Sorry, we couldn’t find the page you’re looking for.
            </p>
            <Link
                href="/"
                className="mt-6 inline-block text-blue-600 hover:underline"
            >
                Back to home
            </Link>
        </section>
    );
}