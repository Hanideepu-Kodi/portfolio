import { Hero } from "../components/Hero";
import { Intro } from "../components/Intro";
import { SelectedWork } from "../components/SelectedWork";
import { ProductionExperience } from "../components/ProductionExperience";
import { InsideKodoc } from "../components/InsideKodoc";
import { MoreProjects } from "../components/MoreProjects";
import { AboutContact } from "../components/AboutContact";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <SelectedWork />
      <ProductionExperience />
      <InsideKodoc />
      <MoreProjects />
      <AboutContact />
    </>
  );
}
