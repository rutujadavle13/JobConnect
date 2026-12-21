import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import JobCard from "../components/JobCard";
import API from "../services/api";

function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [jobs, setJobs] = useState([]);
  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [jobType, setJobType] = useState(searchParams.get("jobType") || "");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJobs = async (filters = {}) => {
    try {
      setLoading(true);
      setError("");

      const params = {};

      if (filters.keyword) params.keyword = filters.keyword;
      if (filters.location) params.location = filters.location;
      if (filters.jobType) params.jobType = filters.jobType;

      const response = await API.get("/jobs", { params });

      setJobs(response.data.jobs || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load jobs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs({
      keyword: searchParams.get("keyword") || "",
      location: searchParams.get("location") || "",
      jobType: searchParams.get("jobType") || "",
    });
  }, [searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();

    const params = {};

    if (keyword.trim()) params.keyword = keyword.trim();
    if (location.trim()) params.location = location.trim();
    if (jobType) params.jobType = jobType;

    setSearchParams(params);
  };

  const clearFilters = () => {
    setKeyword("");
    setLocation("");
    setJobType("");
    setSearchParams({});
  };

  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900">
            Find Your Dream Job
          </h1>

          <p className="text-gray-500 mt-3">
            Explore opportunities that match your skills and interests.
          </p>
        </div>

        {/* Search and Filters */}
        <form
          onSubmit={handleSearch}
          className="bg-white shadow-sm border rounded-xl p-5 mb-10 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <input
            type="text"
            placeholder="Job title or keyword"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="border rounded-lg p-3 outline-blue-500"
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="border rounded-lg p-3 outline-blue-500"
          />

          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="border rounded-lg p-3 outline-blue-500"
          >
            <option value="">All Job Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
            <option value="Remote">Remote</option>
            <option value="Contract">Contract</option>
          </select>

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700"
            >
              <Search size={18} /> Search
            </button>

            <button
              type="button"
              onClick={clearFilters}
              className="bg-gray-100 px-4 rounded-lg hover:bg-gray-200"
            >
              Clear
            </button>
          </div>
        </form>

        {/* Job Results */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Available Jobs</h2>

          <span className="text-gray-500">{jobs.length} jobs found</span>
        </div>

        {loading ? (
          <p className="text-center py-16 text-gray-500">Loading jobs...</p>
        ) : error ? (
          <p className="text-center py-16 text-red-500">{error}</p>
        ) : jobs.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border">
            <h3 className="text-xl font-semibold">No Jobs Found</h3>

            <p className="text-gray-500 mt-2">
              Try changing your search filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

export default Jobs;
