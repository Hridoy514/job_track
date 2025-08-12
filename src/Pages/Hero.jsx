import React from "react";

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-white py-16 md:py-24">
      <div className="container mx-auto px-4 flex flex-col-reverse md:flex-row items-center justify-between">
        {/* Left content */}
        <div className="w-full md:w-1/2 mt-10 md:mt-0">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Find Your <span className="text-blue-600">Dream Job</span> Today
          </h1>
          <p className="text-lg text-gray-700 mb-6">
            Explore thousands of job opportunities across top companies. Apply
            easily and track your journey toward your dream career—all in one
            place.
          </p>
          <a
            href="#companies"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold py-3 px-6 rounded-xl transition duration-300"
          >
            Explore Companies
          </a>
        </div>

        {/* Right image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="https://i.ibb.co.com/pB30dSXs/hero-job.png"
            alt="Job Hunt Illustration"
            className="w-[90%] max-w-md md:max-w-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
