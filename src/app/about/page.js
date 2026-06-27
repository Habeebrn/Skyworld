
// Import other sections here as you build them, like AboutTeam or AboutGallery

import Footer from "@/Components/Footer/Footer";
import AboutHero from "./AboutHero/AboutHero";
import AboutTeam from "./AboutTeam/AboutTeam";
import Header from "@/Components/Header/Header";



export const metadata = {
//   title: "About MotoGloss detailing Excellence",
//   description: "Learn about MotoGloss, and our journey in providing premium automotive care in Perinthalmanna.",
};

export default function AboutPage() {
  return (
    <main>

      <Header/>

      <AboutHero/>
      <AboutTeam/>

      <Footer/>
    </main>
  );
}