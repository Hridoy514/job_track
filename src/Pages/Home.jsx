import React from "react";
import Hero from "./Hero";
import CompanyList from "../Components/CompanyList";
import Career from "./Career";
import TopEmployers from "./TopEmployers";
import AboutSection from "./AboutSection";

const Home = () => {
  return (
      <>
          <Hero></Hero>
          <Career></Career>
          <CompanyList></CompanyList>
          <TopEmployers></TopEmployers>
          <AboutSection></AboutSection>
      </>
  );
};

export default Home;
