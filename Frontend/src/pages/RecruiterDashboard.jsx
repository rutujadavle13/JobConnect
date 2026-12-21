import { useEffect, useState } from "react";
import {
  PlusCircle,
  BriefcaseBusiness,
  Users,
  Pencil,
  Trash2,
  Eye,
  X,
} from "lucide-react";

import API from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const initialForm = {
  title: "",
  company: "",
  location: "",
  jobType: "Full-time",
  salary: "",
  description: "",
  requirements: "",
  skills: "",
};

function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "null");

  // Fetch recruiter jobs
  const fetchMyJobs = async () => {
    try {
      setLoading(true);

      const response = await API.get("/jobs/recruiter/my-jobs");

      setJobs(response.data.jobs || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to fetch your jobs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyJobs();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Create or update job
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setSaving(true);

    const jobData = {
      ...formData,
      requirements: formData.requirements
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      skills: formData.skills
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    };

    try {
      if (editingId) {
        await API.put(`/jobs/${editingId}`, jobData);
        setMessage("Job updated successfully!");
      } else {
        await API.post("/jobs", jobData);
        setMessage("Job posted successfully!");
      }

      setFormData(initialForm);
      setEditingId(null);
      await fetchMyJobs();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save job.");
    } finally {
      setSaving(false);
    }
  };

  // Load job data into form
  const handleEdit = (job) => {
    setEditingId(job._id);

    setFormData({
      title: job.title || "",
      company: job.company || "",
      location: job.location || "",
      jobType: job.jobType || "Full-time",
      salary: job.salary || "",
      description: job.description || "",
      requirements: (job.requirements || []).join(", "),
      skills: (job.skills || []).join(", "),
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setFormData(initialForm);
  };

  // Delete job
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) {
      return;
    }

    try {
      setError("");
      setMessage("");

      await API.delete(`/jobs/${id}`);

      setMessage("Job deleted successfully!");

      if (selectedJob?._id === id) {
        setSelectedJob(null);
        setApplications([]);
      }

      await fetchMyJobs();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete job.");
    }
  };

  // View applicants
  const handleViewApplicants = async (job) => {
    try {
      setError("");
      setSelectedJob(job);

      const response = await API.get(`/applications/job/${job._id}`);

      setApplications(response.data.applications || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load applicants.");
    }
  };

  // Update application status
  const updateStatus = async (applicationId, status) => {
    try {
      setError("");
      setMessage("");

      await API.patch(`/applications/${applicationId}/status`, { status });

      setMessage("Application status updated successfully!");

      if (selectedJob) {
        await handleViewApplicants(selectedJob);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update status.");
    }
  };

  const totalApplicants = applications.length;

  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold">Recruiter Dashboard</h1>

            <p className="text-gray-500 mt-2">
              Welcome back, {user?.name || "Recruiter"}! Manage your jobs and
              candidates.
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
          <div className="bg-white border rounded-xl p-6">
            <div className="flex justify-between">
              <p className="text-gray-500">Total Jobs Posted</p>
              <BriefcaseBusiness className="text-blue-600" />
            </div>

            <h2 className="text-3xl font-bold mt-4">{jobs.length}</h2>
          </div>

          <div className="bg-white border rounded-xl p-6">
            <div className="flex justify-between">
              <p className="text-gray-500">Applicants for Selected Job</p>
              <Users className="text-green-600" />
            </div>

            <h2 className="text-3xl font-bold mt-4">{totalApplicants}</h2>
          </div>
        </div>

        {/* Messages */}
        {message && (
          <p className="bg-green-100 text-green-700 p-4 rounded-lg mb-5">
            {message}
          </p>
        )}

        {error && (
          <p className="bg-red-100 text-red-600 p-4 rounded-lg mb-5">{error}</p>
        )}

        {/* Create Job Form */}
        <section className="bg-white border rounded-xl p-6 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <PlusCircle className="text-blue-600" size={28} />

            <h2 className="text-2xl font-bold">
              {editingId ? "Edit Job" : "Post a New Job"}
            </h2>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            <input
              name="title"
              placeholder="Job Title"
              value={formData.title}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

            <input
              name="company"
              placeholder="Company Name"
              value={formData.company}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

            <input
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

            <select
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
              className="border rounded-lg p-3"
            >
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Internship</option>
              <option>Remote</option>
              <option>Contract</option>
            </select>

            <input
              name="salary"
              placeholder="Salary (e.g. ₹15,000 per month)"
              value={formData.salary}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />

            <input
              name="requirements"
              placeholder="Requirements (comma separated)"
              value={formData.requirements}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />

            <input
              name="skills"
              placeholder="Skills (comma separated)"
              value={formData.skills}
              onChange={handleChange}
              className="border rounded-lg p-3 md:col-span-2"
            />

            <textarea
              name="description"
              placeholder="Job Description"
              value={formData.description}
              onChange={handleChange}
              rows={5}
              className="border rounded-lg p-3 md:col-span-2"
              required
            />

            <div className="flex gap-3 md:col-span-2">
              <button
                type="submit"
                disabled={saving}
                className="bg-blue-600 text-white px-7 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {saving ? "Saving..." : editingId ? "Update Job" : "Post Job"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="bg-gray-200 px-6 py-3 rounded-lg"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* My Jobs */}
        <section className="bg-white border rounded-xl overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">My Job Postings</h2>
          </div>

          {loading ? (
            <p className="text-center py-12">Loading jobs...</p>
          ) : jobs.length === 0 ? (
            <p className="text-center py-12 text-gray-500">
              You haven't posted any jobs yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="p-5">Job Title</th>
                    <th className="p-5">Company</th>
                    <th className="p-5">Location</th>
                    <th className="p-5">Type</th>
                    <th className="p-5">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {jobs.map((job) => (
                    <tr key={job._id} className="border-t">
                      <td className="p-5 font-medium">{job.title}</td>

                      <td className="p-5">{job.company}</td>

                      <td className="p-5">{job.location}</td>

                      <td className="p-5">{job.jobType}</td>

                      <td className="p-5">
                        <div className="flex gap-4 items-center">
                          <button
                            onClick={() => handleViewApplicants(job)}
                            title="View Applicants"
                            className="text-green-600"
                          >
                            <Eye size={19} />
                          </button>

                          <button
                            onClick={() => handleEdit(job)}
                            title="Edit Job"
                            className="text-blue-600"
                          >
                            <Pencil size={19} />
                          </button>

                          <button
                            onClick={() => handleDelete(job._id)}
                            title="Delete Job"
                            className="text-red-600"
                          >
                            <Trash2 size={19} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Applicants */}
        {selectedJob && (
          <section className="bg-white border rounded-xl mt-10 overflow-hidden">
            <div className="p-6 border-b flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">Applicants</h2>

                <p className="text-gray-500 mt-1">
                  {selectedJob.title} – {selectedJob.company}
                </p>
              </div>

              <button
                onClick={() => {
                  setSelectedJob(null);
                  setApplications([]);
                }}
                className="text-gray-500"
                aria-label="Close applicants"
              >
                <X />
              </button>
            </div>

            {applications.length === 0 ? (
              <p className="text-center py-12 text-gray-500">
                No candidates have applied for this job yet.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="p-5">Candidate</th>
                      <th className="p-5">Email</th>
                      <th className="p-5">Applied Date</th>
                      <th className="p-5">Status</th>
                      <th className="p-5">Update Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {applications.map((application) => (
                      <tr key={application._id} className="border-t">
                        <td className="p-5 font-medium">
                          {application.candidate?.name || "Candidate"}
                        </td>

                        <td className="p-5">
                          {application.candidate?.email || "-"}
                        </td>

                        <td className="p-5">
                          {new Date(application.createdAt).toLocaleDateString()}
                        </td>

                        <td className="p-5">{application.status}</td>

                        <td className="p-5">
                          <select
                            value={application.status}
                            onChange={(e) =>
                              updateStatus(application._id, e.target.value)
                            }
                            className="border rounded-lg p-2"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Reviewed">Reviewed</option>
                            <option value="Shortlisted">Shortlisted</option>
                            <option value="Rejected">Rejected</option>
                            <option value="Accepted">Accepted</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}

export default RecruiterDashboard;
