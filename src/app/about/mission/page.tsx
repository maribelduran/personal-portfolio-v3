import Image from "next/image";
import maribelPhoto from "./Maribel.jpeg";

import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Mission",
    description:
        "My mission is to make a positive impact in the world by inspiring others to be kind, happy, and healthy.",
};

export default function Mission() {

    return (
        <section id="mission" className="py-12">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                Mission
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                My mission is to make a positive impact in the world by inspiring others to be kind, happy, and healthy.
            </p>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                My mission as a developer is to contribute to applications that empower and improve lives. I believe that through code we can make the world a better place by building products that empower communities. Let's change the world together!
            </p>
            <Image
                src={maribelPhoto}
                alt="Maribel at the Salt Lake Flats in Utah"
                className="mt-8 h-auto w-full max-w-sm rounded-xl"
            />
        </section>
    );
}