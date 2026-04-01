import React from "react";
import ProductBar from "../Components/ProductBar";
import Gemini from "../Layout/Gemini";
import Hero from "../Components/Home/Hero";
import DeatilsBar from "../Components/Home/DeatilsBar";
import CategorySection from "../Components/Home/CategoryBar";
import Offer from "../Components/Home/Offer";
import DealBar from "../Components/Home/DealBar";
import DiscontBar from "../Components/Home/DiscontBar";
import Newsletter from "../Components/Home/Newsletter";

const Home = () => {
  return (
    <>
      <section>
        {/* <Gemini/> */}
        <Hero />
        <DeatilsBar />
        <CategorySection />
        <ProductBar />
        <Offer />
        <DealBar />
        <DiscontBar />
        <Newsletter />
      </section>
    </>
  );
};

export default Home;
