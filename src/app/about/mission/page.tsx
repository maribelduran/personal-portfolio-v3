import Image from "next/image";
import maribelPhoto from "./Maribel.jpeg";
import { missionCopy } from "./mission-copy";
import MissionContent from "./MissionContent";

import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Mission",
    description:
        "My mission is to make a positive impact in the world by inspiring others to be kind, happy, and healthy.",
};

export default function Mission() {
    return (
        <MissionContent locale="en" />
    );
}