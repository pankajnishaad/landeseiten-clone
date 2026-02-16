import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Experiences from "../components/Experiences";
import WarumWebsite from "../components/WarumWebsite";
import WebsiteHurdles from "../components/WebsiteHurdles";
import WebsiteComparison from "../components/WebsiteComparison";
import CustomersWebsites from "../components/CustomersWebsites";
import BuildNewWebsite from "../components/BuildNewWebsite";
import IndustryExamples from "../components/IndustryExamples";
import CaseStudies from "../components/CaseStudies";
import Process from "../components/Process";
import Faq from "../components/Faq";
import MoreAbout from "../components/MoreAbout";
import AboutLandeseiten from "../components/AboutLandeseiten";
import TeamSection from "../components/TeamSection";
import Footer from "../components/Footer";
// import MoreAboutLandeseiten from "../components/AboutLandeseiten";

export default function LandingPage() {
  return (
    <div className="bg-[#2b0249] text-white overflow-hidden pt-24">
      <Navbar />
      <Hero />
      <Experiences />
      <WarumWebsite />
      <WebsiteHurdles />
      <WebsiteComparison />
      <CustomersWebsites />
      <BuildNewWebsite />
      <IndustryExamples />
      <CaseStudies/>
      <Process/>
      <Faq/>
      <MoreAbout/>
      <AboutLandeseiten/>
      <TeamSection/>
      <Footer/>
      
    </div>
  );
}