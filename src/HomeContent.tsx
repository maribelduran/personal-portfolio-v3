import { Suspense } from "react";
import DailyGallery from "./dailyGallery";
import DailyQuote from "./dailyQuotes";
import { homeCopy } from "./home-copy";


export default function HomeContent({ locale, }: { locale: keyof typeof homeCopy; }) {
    const copy = homeCopy[locale]

    return (
        <section className="py-12">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                {copy.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-gray-600 dark:text-gray-300">
                {copy.roles}
            </p>
            <p className="mt-4 max-w-2xl text-base text-gray-600 dark:text-gray-300">
                {copy.intro}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                <Suspense fallback={<p>{copy.galleryLoading}</p>}>
                    <DailyGallery locale={locale} />
                </Suspense>
            </div>
            <section aria-labelledby="daily-quote-heading" className="mt-10 border-t border-gray-200 pt-6 text-center dark:border-gray-700 sm:mt-16">
                <h2 id="daily-quote-heading" className="text-sm font-semibold text-blue-700">
                    {copy.quoteHeading}
                </h2>
                <blockquote className="mt-2 text-xl leading-relaxed text-gray-800">
                    <Suspense fallback={<p>{copy.quoteLoading}</p>}>
                        <DailyQuote locale={locale} />
                    </Suspense>
                </blockquote>
            </section>
        </section>
    );
}
