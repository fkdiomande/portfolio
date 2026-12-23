import { Ai } from "@/components/Ai";
import { Back } from "@/components/Back";
import { DevOps } from "@/components/DevOps";
import { Experiences } from "@/components/Experiences";
import { Footer } from "@/components/Footer";
import { Front } from "@/components/Front";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Soft } from "@/components/Soft";

export const meta = {
  title: "Franck DIOMANDE",
  description:
    "Franck Diomande, Lead Full-Stack Web Developer with 14+ years taking ideas to production: front-end, back-end, AI agents and DevOps.",
};

export const HomePage = () => (
  <>
    <Hero />
    <Skills />
    <Front />
    <Back />
    <Ai />
    <DevOps />
    <Soft />
    <Experiences />
    <Footer />
  </>
);
