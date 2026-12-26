import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100vh-18rem)] items-center px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-xl text-center">
        <p className="text-7xl font-black text-primary/15 sm:text-9xl">404</p>
        <h1 className="-mt-8 text-3xl font-bold text-heading sm:text-4xl">Page not found</h1>
        <p className="mt-4 leading-7 text-body">
          The page you are looking for does not exist or may have moved.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white"
        >
          <ArrowLeft size={17} /> Back to Home
        </Link>
      </div>
    </section>
  );
}