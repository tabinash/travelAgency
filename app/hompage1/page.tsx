import React from 'react';
import FeaturedDestinations from './FeaturedDestinations';
import Hero from './Hero';
import About from './About';
import Testimonials from './Testimonials';
import DestinationHighlights from './DestinationHighlights';
import TrekkingAdventures from './TrekkingAdventures';
import CallToAction from './CallToAction';
// import FAQ from './FAQ';
import TravelExperiences from './TravelExperiences';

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
