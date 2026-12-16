import { Suspense } from "react";
import DailyGallery from "./dailyGallery";
import DailyQuote from "./dailyQuotes";


export default function HomePage() {
  return (
    <section className="py-12">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
        HI, I'M MARIBEL
      </h1>
      <p className="mt-4 max-w-2xl text-base text-gray-600 dark:text-gray-300">
        Mom | Traveler | Runner | Engineer | Mentor | Writer
      </p>
      <p className="mt-4 max-w-2xl text-base text-gray-600 dark:text-gray-300">
        Welcome to my playground. A little bit of everything, always curious.
      </p>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        <Suspense fallback={<p>Loading today’s gallery…</p>}>
          <DailyGallery />
        </Suspense>
      </div>
      <section aria-labelledby="daily-quote-heading" className="mt-10 border-t border-gray-200 pt-6 text-center dark:border-gray-700 sm:mt-16">
        <h2 id="daily-quote-heading" className="text-sm font-semibold text-blue-700">
          Quote of the Day
        </h2>
        <blockquote className="mt-2 text-xl leading-relaxed text-gray-800">
          <Suspense fallback={<p>Loading today’s quote…</p>}>
            <DailyQuote />
          </Suspense>
        </blockquote>
      </section>
    </section>
  );
}
