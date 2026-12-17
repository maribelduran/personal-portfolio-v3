import Link from "next/link";
import { valuesCopy } from "./values-copy";

export default function ValuesContent({ locale, }: { locale: keyof typeof valuesCopy; }) {
    const copy = valuesCopy[locale]; // Use the locale prop to select the appropriate language

    return (
        <section id="values" className="py-12">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                {copy.title}
            </h1>

            <dl className="mt-6 space-y-4 mt-4 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                <div>
                    <dt className="font-bold">{copy.value1}</dt>
                    <dd>{copy.value1Description}</dd>
                </div>
                <div>
                    <dt className="font-bold">{copy.value2}</dt>
                    <dd>{copy.value2Description}</dd>
                </div>
                <div>
                    <dt className="font-bold">{copy.value3}</dt>
                    <dd>{copy.value3Description}</dd>
                </div>
                <div>
                    <dt className="font-bold">{copy.value4}</dt>
                    <dd>{copy.value4Description}</dd>
                </div>
                <div>
                    <dt className="font-bold">{copy.value5}</dt>
                    <dd>{copy.value5Description}</dd>
                </div>
            </dl>

        </section >
    );
}