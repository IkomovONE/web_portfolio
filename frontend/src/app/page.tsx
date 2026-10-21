"use client";

import dynamic from "next/dynamic";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const Hero = dynamic(() => import("@/components/sections/Hero").then(m => m.Hero), { ssr: false });
const About = dynamic(() => import("@/components/sections/About").then(m => m.About), { ssr: false });
const Experience = dynamic(() => import("@/components/sections/Experience").then(m => m.Experience), { ssr: false });
const Projects = dynamic(() => import("@/components/sections/Projects").then(m => m.Projects), { ssr: false });
const Skills = dynamic(() => import("@/components/sections/Skills").then(m => m.Skills), { ssr: false });
const Recommendations = dynamic(() => import("@/components/sections/Recommendations").then(m => m.Recommendations), { ssr: false });
const Contact = dynamic(() => import("@/components/sections/Contact").then(m => m.Contact), { ssr: false });

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="flex-1 pt-16 lg:pt-20">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Recommendations />
        <Contact />
      </main>
      <Footer />
    </>
  );
}