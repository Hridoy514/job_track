import React from 'react';

const Career = () => {
    return (
      <div>
        <section className="bg-white px-4 md:px-12 lg:px-24 py-38 ">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Career Resources
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-blue-50 p-6 rounded-2xl shadow hover:shadow-lg transition cursor-pointer">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">
                Resume Writing Tips
              </h3>
              <p className="text-gray-600">
                Learn how to structure an impactful resume that stands out to
                recruiters.
              </p>
            </div>
            <div className="bg-green-50 p-6 rounded-2xl shadow hover:shadow-lg transition cursor-pointer">
              <h3 className="text-xl font-semibold text-green-800 mb-2">
                Interview Preparation
              </h3>
              <p className="text-gray-600">
                Master common interview questions and craft smart answers with
                confidence.
              </p>
            </div>
            <div className="bg-purple-50 p-6 rounded-2xl shadow hover:shadow-lg transition cursor-pointer">
              <h3 className="text-xl font-semibold text-purple-800 mb-2">
                Career Planning
              </h3>
              <p className="text-gray-600">
                Explore growth paths and align your skills with future job
                market trends.
              </p>
            </div>
          </div>
        </section>
      </div>
    );
};

export default Career;