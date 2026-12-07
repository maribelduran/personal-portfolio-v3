import Image from "next/image";
import Link from "next/link";
import maribelPhoto from "./Maribel.jpeg";
import { missionCopy } from "./mission-copy";

export default function MissionContent({ locale, }: { locale: keyof typeof missionCopy; }) {
    const copy = missionCopy[locale]; // Use the locale prop to select the appropriate language

    return (
        <section id="mission" className="py-12">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                {copy.title}
            </h1>
            {locale === "en" ? (
                <Link href="/es/about/mission" lang="es" className="text-blue-700 underline">
                    Leer en español
                </Link>
            ) : (
                <Link href="/about/mission" lang="en" className="text-blue-700 underline">
                    Read in English
                </Link>
            )}
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                {copy.intro}
            </p>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                My mission as a developer is to contribute to applications that empower and improve lives. I believe that through code we can make the world a better place by building products that empower communities. Let's change the world together!
            </p>
            <Image
                src={maribelPhoto}
                alt={copy.imageAlt}
                className="mt-8 h-auto w-full max-w-sm rounded-xl"
            />
        </section>
    );
}