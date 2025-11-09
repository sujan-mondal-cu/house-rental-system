import React from "react";
import Hero from "../components/hero/Hero";
import About from "../components/about/About";
import Houses from "../components/houses/Houses";
import Testimonials from "../components/testimonials/Testimonials";
import Contact from "../components/contact/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Houses />
      <Testimonials />
      <Contact />
    </>
  );
}
