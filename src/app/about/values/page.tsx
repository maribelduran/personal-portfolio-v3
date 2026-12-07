import type { Metadata } from "next";
import ValuesContent from "./ValuesContent";

export const metadata: Metadata = {
    title: "Values",
    description:
        "These are the core values that guide my personal and professional life.",
};

export default function Values() {
    return (
        <ValuesContent locale="en" />
    );
}