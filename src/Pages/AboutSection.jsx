import React from "react";

const AboutSection = () => {
  return (
    <section id="about" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            About JobTrack
          </h2>
          <p className="text-gray-600 text-lg mb-6">
            JobTrack is a modern job portal designed to connect talented
            individuals with top companies. Whether you're a recent graduate or
            an experienced professional, our platform simplifies job searching,
            application tracking, and career growth.
          </p>
          <ul className="space-y-3 text-gray-700 text-base list-disc pl-5">
            <li>Search and apply for jobs with ease</li>
            <li>Track applications and receive updates</li>
            <li>Explore companies, roles, and reviews</li>
            <li>Secure login and personalized profiles</li>
          </ul>
        </div>
        <div className="relative">
          <img
            src="https://i.ibb.co.com/pB30dSXs/hero-job.png"
            alt="Job search illustration"
            className="w-full max-w-md mx-auto"
          />
          <div className="absolute bottom-[-20px] right-[-20px] bg-blue-600 text-white text-sm px-4 py-2 rounded shadow-lg">
            Smart, Simple & Secure
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
