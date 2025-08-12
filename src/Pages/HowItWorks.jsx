import React from "react";
import { Link } from "react-router";

const HowItWorks = () => {
  return (
    <div>
      {/* Introductory Section */}
      <section className="bg-gray-100 py-12 px-6 pt-20">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-600 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            JobTrack helps you find job opportunities, get career advice, and
            connect with top employers. Here's a step-by-step guide to using the
            website.
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="bg-white py-12 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Step 1: Create an Account */}
            <div className="border p-6 rounded-lg shadow-lg hover:shadow-2xl transition">
              <h3 className="text-2xl font-semibold text-blue-600 mb-4">
                Step 1: Create an Account
              </h3>
              <p className="text-gray-600">
                Start by creating an account to save your job preferences, apply
                for positions, and get personalized recommendations.
              </p>
            </div>

            {/* Step 2: Browse Jobs */}
            <div className="border p-6 rounded-lg shadow-lg hover:shadow-2xl transition">
              <h3 className="text-2xl font-semibold text-blue-600 mb-4">
                Step 2: Browse Jobs
              </h3>
              <p className="text-gray-600">
                Explore job opportunities by browsing categories like
                technology, healthcare, or finance. Filter jobs by location,
                salary, and more.
              </p>
            </div>

            {/* Step 3: Apply to Jobs */}
            <div className="border p-6 rounded-lg shadow-lg hover:shadow-2xl transition">
              <h3 className="text-2xl font-semibold text-blue-600 mb-4">
                Step 3: Apply to Jobs
              </h3>
              <p className="text-gray-600">
                Once you find the perfect job, apply directly through the
                website with your saved profile information and resume.
              </p>
            </div>

            {/* Step 4: Connect with Employers */}
            <div className="border p-6 rounded-lg shadow-lg hover:shadow-2xl transition">
              <h3 className="text-2xl font-semibold text-blue-600 mb-4">
                Step 4: Connect with Employers
              </h3>
              <p className="text-gray-600">
                Connect with top employers, follow your favorite companies, and
                get notifications for new job openings or events.
              </p>
            </div>

            {/* Step 5: Get Career Resources */}
            <div className="border p-6 rounded-lg shadow-lg hover:shadow-2xl transition">
              <h3 className="text-2xl font-semibold text-blue-600 mb-4">
                Step 5: Get Career Resources
              </h3>
              <p className="text-gray-600">
                Access career resources, including resume tips, interview
                preparation guides, and salary insights to boost your job
                search.
              </p>
            </div>

            {/* Step 6: Personalize Your Experience */}
            <div className="border p-6 rounded-lg shadow-lg hover:shadow-2xl transition">
              <h3 className="text-2xl font-semibold text-blue-600 mb-4">
                Step 6: Personalize Your Experience
              </h3>
              <p className="text-gray-600">
                Customize your profile and job preferences to get
                recommendations tailored to your skills and goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion Section */}
      <section className="bg-blue-500 py-12 px-6 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-4">
            Ready to Find Your Dream Job?
          </h3>
          <p className="text-lg mb-6">
            Start your journey today by creating an account and exploring the
            thousands of job opportunities waiting for you.
          </p>
          <Link
            to="/register"
            className="bg-white text-blue-600 py-2 px-6 rounded-full text-lg hover:bg-gray-100"
          >
            Sign Up Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;
