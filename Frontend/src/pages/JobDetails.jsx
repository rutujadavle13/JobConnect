import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  MapPin,
  Briefcase,
  IndianRupee,
  Calendar,
  Building2,
} from "lucide-react";

import API from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await API.get(`/jobs/${id}`);
        setJob(response.data.job);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load job.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const handleApply = async () => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!token) {
      navigate("/login");
      return;
    }

    if (user?.role !== "candidate") {
      setError("Only candidates can apply for jobs.");
      return;
    }

    try {
      setApplying(true);
      setError("");
      setMessage("");

      const response = await API.post(`/applications/${id}/apply`, {
        coverLetter,
      });

      setMessage(response.data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Application failed.");
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <p className="text-center py-20">Loading job details...</p>
        <Footer />
      </>
    );
  }

  if (!job) {
    return (
      <>
        <Navbar />
        <p className="text-center py-20 text-red-600">
          {error || "Job not found"}
        </p>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 py-12">
        <Link to="/jobs" className="text-blue-600 hover:underline">
          ← Back to Jobs
        </Link>

        <div className="bg-white border rounded-2xl shadow-sm p-8 mt-6">
          <div className="flex flex-col md:flex-row justify-between gap-5">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>

              <p className="text-blue-600 text-xl mt-3">{job.company}</p>
            </div>

            <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full h-fit">
              {job.jobType}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8 text-gray-600">
            <p className="flex items-center gap-3">
              <MapPin className="text-blue-600" />
              {job.location}
            </p>

            <p className="flex items-center gap-3">
              <Briefcase className="text-blue-600" />
              {job.jobType}
            </p>

            <p className="flex items-center gap-3">
              <IndianRupee className="text-blue-600" />
              {job.salary || "Not disclosed"}
            </p>

            <p className="flex items-center gap-3">
              <Calendar className="text-blue-600" />
              {job.deadline
                ? new Date(job.deadline).toLocaleDateString()
                : "No deadline specified"}
            </p>

            <p className="flex items-center gap-3">
              <Building2 className="text-blue-600" />
              {job.company}
            </p>
          </div>

          <hr className="my-8" />

          <section>
            <h2 className="text-xl font-bold mb-4">Job Description</h2>

            <p className="text-gray-600 leading-8 whitespace-pre-line">
              {job.description}
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-bold mb-4">Requirements</h2>

            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              {job.requirements?.length > 0 ? (
                job.requirements.map((item, index) => (
                  <li key={index}>{item}</li>
                ))
              ) : (
                <li>No specific requirements listed.</li>
              )}
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-bold mb-4">Required Skills</h2>

            <div className="flex flex-wrap gap-3">
              {job.skills?.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <hr className="my-8" />

          <section>
            <h2 className="text-2xl font-bold mb-4">Apply for this Job</h2>

            <label className="block font-medium mb-2">Cover Letter</label>

            <textarea
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              placeholder="Tell the recruiter why you are suitable for this job..."
              rows={5}
              className="w-full border rounded-lg p-4 outline-blue-500"
            />

            {message && (
              <p className="bg-green-100 text-green-700 p-3 rounded-lg mt-4">
                {message}
              </p>
            )}

            {error && (
              <p className="bg-red-100 text-red-600 p-3 rounded-lg mt-4">
                {error}
              </p>
            )}

            <button
              onClick={handleApply}
              disabled={applying || job.status !== "Active"}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg mt-5 hover:bg-blue-700 disabled:opacity-50"
            >
              {applying
                ? "Submitting..."
                : job.status !== "Active"
                  ? "Applications Closed"
                  : "Apply Now"}
            </button>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default JobDetails;
