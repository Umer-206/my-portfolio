import { Hero } from "../components/home/Hero";
import { Expertise } from "../components/home/Expertise";
import { HomeProjects } from "../components/home/HomeProjects";
import { ContactCta } from "../components/home/ContactCta";

export const Home = () => {
  return (
    <main className="flex-grow pt-32 pb-24 page-shell">
      <Hero />
      <Expertise />
      <HomeProjects />
      <ContactCta />
    </main>
  );
};
