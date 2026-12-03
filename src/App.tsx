import Image from "next/image";
import homeImagesList from "./data/homeImages.json";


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
        {homeImagesList.map((image) => {
          return (
            <Image
              key={image.img}
              id={image.name}
              width={500}
              height={500}
              src={`/images/home/${image.img}`}
              alt={image.description ?? "Home Image"}
              className="aspect-[3/4] w-full rounded-xl object-cover"
            />
          );
        })}
      </div>
      <section aria-labelledby="daily-quote-heading" className="mt-10 border-t border-gray-200 pt-6 text-center dark:border-gray-700 sm:mt-16">
        <h2 id="daily-quote-heading" className="text-sm font-semibold text-blue-700">
          Quote of the Day
        </h2>
        <blockquote className="mt-2 text-xl leading-relaxed text-gray-800">
          <p>“If you can dream it, you can do it." - Walt Disney</p>
        </blockquote>
      </section>
    </section>
  );
}
