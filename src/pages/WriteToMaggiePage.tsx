import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import WriteToMaggie from "@/components/sections/WriteToMaggie";
import Contact from "@/components/sections/Contact";
import GiveAway from "@/components/sections/GiveAway";
import Projects from "@/components/sections/Projects";
import Footer from "@/components/sections/Footer";

export default function WriteToMaggiePage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <Navigation />
      <WriteToMaggie />
      <Contact />
      <GiveAway />
      <Projects />
      <Footer />
    </>
  );
}
