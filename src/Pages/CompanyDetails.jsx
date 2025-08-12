import { useParams } from "react-router";
import { useEffect, useState } from "react";


const CompanyDetails = () => {
  const { id } = useParams();
  console.log(id)
  console.log("first")
  const [company, setCompany] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    fetch("/companies.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((c) => c.id.toString() === id);
        setCompany(found);
      });
  }, [id]);

  if (!company) {
    return <div className="text-center mt-10 text-xl">Company not found.</div>;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto pt-20">
      <div className="mb-10">
        <img src={company.logo} alt={company.name} className="h-20 mb-4" />
        <h1 className="text-3xl font-bold">{company.name}</h1>
        <p className="text-gray-600">{company.location}</p>
        <p className="text-gray-600">{company.industry}</p>
        <a
          href={company.website}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          Visit Website
        </a>
      </div>

      <h2 className="text-2xl font-semibold mb-4">Available Jobs</h2>
      <div className="grid grid-cols-1 gap-4">
        {company.jobs?.map((job) => (
          <div key={job.id} className="border rounded p-4 shadow">
            <h3 className="text-xl font-bold">{job.title}</h3>
            <p className="text-gray-700">Type: {job.jobType}</p>
            <p className="text-gray-700">Salary: {job.salary}</p>
            <button
              onClick={() => setSelectedJob(job)}
              className="mt-3 px-4 py-2 bg-blue-600 text-white rounded"
            >
              Details
            </button>
          </div>
        ))}
      </div>

      {selectedJob && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded max-w-xl w-full relative">
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-2 right-3 text-gray-600 text-xl font-bold"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-2">{selectedJob.title}</h2>
            <p className="mb-2 text-gray-700">{selectedJob.description}</p>
            <p className="mb-2">
              <strong>Location:</strong> {selectedJob.location}
            </p>
            <p className="mb-2">
              <strong>Type:</strong> {selectedJob.jobType}
            </p>
            <p className="mb-2">
              <strong>Salary:</strong> {selectedJob.salary}
            </p>
            <div className="mb-4">
              <strong>Requirements:</strong>
              <ul className="list-disc list-inside">
                {selectedJob.requirements.map((req, i) => (
                  <li key={i}>{req}</li>
                ))}
              </ul>
            </div>
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 px-4 py-2 bg-green-600 text-white rounded"
            >
              Apply
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyDetails;
