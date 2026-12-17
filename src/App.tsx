import HomeContent from "./HomeContent";

export const metadata = {
  title: "Home",
  description: "Welcome to my personal portfolio website, where I share my journey, experiences, and insights.",
};


export default function HomePage() {
  return (
    <HomeContent locale="en" />
  );
}
