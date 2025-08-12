import React from 'react';

const TopEmployers = () => {
    return (
      <div>
        <section className="bg-gray-50 py-17 px-4 md:px-12 lg:px-24">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Top Employers
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            {[
              {
                name: "Alexendar",
                logo: "https://i.ibb.co.com/rKX4g9Nn/medium-shot-man-working-as-lawyer.jpg",
                location: "New York, USA",
              },
              {
                name: "Jarvis",
                logo: "https://i.ibb.co.com/sGgRdxM/young-male-office-worker-suit-holding-documents-isolated-dark-wall.jpg",
                location: "San Francisco, USA",
              },
              {
                name: "Howard",
                logo: "https://i.ibb.co.com/bgj9B603/businessman-black-suit-holding-his-tasklist-smiling.jpg",
                location: "Chicago, USA",
              },
              {
                name: "Phil Solt",
                logo: "https://i.ibb.co.com/tMKM60TY/young-confused-male-office-worker-suit-holding-documents-isolated-dark-wall.jpg",
                location: "Boston, USA",
              },
              {
                name: "Steven Rods",
                logo: "https://i.ibb.co.com/hRhMHQTJ/portrait-confident-young-businessman-with-his-arms-crossed.jpg",
                location: "London, UK",
              },
              {
                name: "Tony Stark",
                logo: "https://i.ibb.co.com/W4PbjB9Q/smiling-handsome-businessman-cafe-counter.jpg",
                location: "Berlin, Germany",
              },
              {
                name: "Wanda Maximolf",
                logo: "https://i.ibb.co.com/TCLr9z3/business-man-sitting-desk-looking-you.jpg",
                location: "Tokyo, Japan",
              },
              {
                name: "Cris Evans",
                logo: "https://i.ibb.co.com/NdQ0dSD9/close-up-photo-young-successful-business-man-black-suit.jpg",
                location: "Sydney, Australia",
              },
              {
                name: "Robert Dawney",
                logo: "https://i.ibb.co.com/RkmGWHRF/handsome-business-guy-with-folder.jpg",
                location: "Toronto, Canada",
              },
              {
                name: "Simon Dhull",
                logo: "https://i.ibb.co.com/NdQ0dSD9/close-up-photo-young-successful-business-man-black-suit.jpg",
                location: "Rome, Italy",
              },
            ].map((company, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-xl shadow flex items-center gap-4 w-64 hover:shadow-lg transition"
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {company.name}
                  </h3>
                  <p className="text-sm text-gray-500">{company.location}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
};

export default TopEmployers;