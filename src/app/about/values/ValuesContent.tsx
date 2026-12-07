import Link from "next/link";
import { valuesCopy } from "./values-copy";

export default function ValuesContent({ locale, }: { locale: keyof typeof valuesCopy; }) {
    const copy = valuesCopy[locale]; // Use the locale prop to select the appropriate language

    return (
        <section id="values" className="py-12">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                {copy.title}
            </h1>
            {locale === "en" ? (
                <Link href="/es/about/values" lang="es" className="text-blue-700 underline">
                    Leer en español
                </Link>
            ) : (
                <Link href="/about/values" lang="en" className="text-blue-700 underline">
                    Read in English
                </Link>
            )}

            <dl className="mt-6 space-y-4 mt-4 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                <div>
                    <dt className="font-bold">Kindness</dt>
                    <dd>To be loving, supportive, and giving</dd>
                </div>
                <div>
                    <dt className="font-bold">Inspire</dt>
                    <dd>To motivate and influence others to reach for their dreams</dd>
                </div>
                <div>
                    <dt className="font-bold">Health</dt>
                    <dd>To cultivate energy, inner peace, and well-being</dd>
                </div>
                <div>
                    <dt className="font-bold">Adventure</dt>
                    <dd>To freely travel and explore new places and ideas</dd>
                </div>
                <div>
                    <dt className="font-bold">Celebrate</dt>
                    <dd>To remember how lucky we are to be part of this world</dd>
                </div>
            </dl>

        </section >
    );
}