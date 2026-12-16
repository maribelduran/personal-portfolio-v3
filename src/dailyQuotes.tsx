import { connection } from "next/server";
import { dailyQuotes } from "./data/dailyQuotes";

const millisecondsPerDay = 86_400_000;

export default async function DailyQuote({
    locale = "en",
}: {
    locale?: "en" | "es";
}) {
    await connection();

    if (dailyQuotes.length === 0) return null;

    const dayNumber = Math.floor(Date.now() / millisecondsPerDay);
    const quote = dailyQuotes[dayNumber % dailyQuotes.length];

    if (!quote) return null;

    return <p>“{quote.quote[locale]}” — {quote.author}</p>;
}