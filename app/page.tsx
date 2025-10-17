import React from 'react';
import FeaturedDestinations from './_hompage/FeaturedDestinations';
import Hero from './_hompage/Hero';
import About from './_hompage/About';
import Testimonials from './_hompage/Testimonials';
import DestinationHighlights from './_hompage/DestinationHighlights';
import TrekkingAdventures from './_hompage/TrekkingAdventures';
import CallToAction from './_hompage/CallToAction';
// import FAQ from './_hompage/FAQ';
import TravelExperiences from './_hompage/TravelExperiences';

const page = () => {
  return (
    <div>
      <Hero />
      <FeaturedDestinations />
      <About />
      <TravelExperiences />
      <TrekkingAdventures />
      <DestinationHighlights />
      <Testimonials />
      {/* <FAQ /> */}
      <CallToAction />
    </div>
  );
};

export default page;
