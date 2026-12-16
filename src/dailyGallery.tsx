import { connection } from "next/server";
import Image from "next/image";
import { dailyImages } from "./data/dailyImages";

const millisecondsPerDay = 86_400_000;

export default async function DailyGallery({
    locale = "en",
}: {
    locale?: "en" | "es";
}) {
    await connection();

    if (dailyImages.length === 0) return null;

    const dayNumber = Math.floor(Date.now() / millisecondsPerDay);
    const photoCount = Math.min(6, dailyImages.length);


    const dailyPhotos = Array.from({ length: photoCount }, (_, position) => {
        const index = (dayNumber + position) % dailyImages.length;
        return dailyImages[index];
    })

    return dailyPhotos.map((image) => {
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
    })
};