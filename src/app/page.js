// import Header from "@/Components/Header/Header";
import ContactUs from "@/Components/ContactUs/ContactUs";
import CoreValues from "@/Components/CoreValues/CoreValues";
import FeaturedTourPackages from "@/Components/FeaturedTourPackages/FeaturedTourPackages";
import Footer from "@/Components/Footer/Footer";
import Header from "@/Components/Header/Header";
import Hero from "@/Components/Hero/Hero";
import Service from "@/Components/ServicesOverview/Service";

import Testimonial from "@/Components/Testimonial/Testimonial";
import WhyChooseUs from "@/Components/WhyChooseUs/WhyChooseUs";






export default function Home() {
  return (
    <>
    
     <Header/>


            <section id="home"><Hero /></section>
      <section id=""><CoreValues /></section>
      <section id="services"><Service /></section>
      <section id="why-us"><WhyChooseUs /></section>
      <section id="packages"><FeaturedTourPackages /></section>
      <section id="testimonials"><Testimonial /></section>
      <section id="contact"><ContactUs /></section>



    <Footer/>


 

      
 
    </>
  );
}