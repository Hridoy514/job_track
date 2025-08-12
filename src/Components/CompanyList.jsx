import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const CompanyList = () => {
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    fetch("/companies.json")
      .then((res) => res.json())
      .then((data) => setCompanies(data))
      .catch((err) => console.error("Failed to load companies:", err));
  }, []);

  return (
    <section id="companies" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Top Hiring Companies
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 items-center">
          {companies.map((company) => (
            <Link
              to={`/companies/${company.id}`}
              key={company.id}
              className="bg-white shadow hover:shadow-lg transition rounded-xl p-4 flex flex-col items-center text-center"
            >
              {company.logo ? (
                <img
                  src={company.logo}
                  alt={company.name}
                  className="w-20 h-20 object-contain mb-3"
                />
              ) : (
                <div className="w-20 h-20 bg-gray-200 text-gray-500 flex items-center justify-center rounded-full mb-3">
                  {company.name.charAt(0)}
                </div>
              )}
              <p className="font-semibold text-gray-700">{company.name}</p>
            </Link>
          ))
          }
        </div>
      </div>
    </section>
  );
};

export default CompanyList;
