import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Values",
    description:
        "These are the core values that guide my personal and professional life.",
};

export default function Values() {

    return (
        <section id="values" className="py-12">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                Values
            </h1>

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