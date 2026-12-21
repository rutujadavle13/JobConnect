import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Trash2,
  User,
} from "lucide-react";

import API from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function CandidateDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [withdrawingId, setWithdrawingId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/applications/my-applications");

      setApplications(response.data.applications || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load your applications.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const withdrawApplication = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to withdraw this application?",
    );

    if (!confirmed) return;

    try {
      setWithdrawingId(id);
      setMessage("");
      setError("");

      const response = await API.delete(`/applications/${id}/withdraw`);

      setMessage(response.data.message);

      setApplications((previous) =>
        previous.filter((application) => application._id !== id),
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to withdraw application.",
      );
    } finally {
      setWithdrawingId(null);
    }
  };

  const getStatusStyle = (status) => {
    const styles = {
      Pending: "bg-yellow-100 text-yellow-700",
      Reviewed: "bg-blue-100 text-blue-700",
      Shortlisted: "bg-green-100 text-green-700",
      Rejected: "bg-red-100 text-red-700",
      Accepted: "bg-emerald-100 text-emerald-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  const pendingCount = applications.filter(
    (item) => item.status === "Pending",
  ).length;

  const shortlistedCount = applications.filter(
    (item) => item.status === "Shortlisted",
  ).length;

  const acceptedCount = applications.filter(
    (item) => item.status === "Accepted",
  ).length;

  const rejectedCount = applications.filter(
    (item) => item.status === "Rejected",
  ).length;

  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 mb-10">
          <div>
            <h1 className="text-3xl font-bold">Candidate Dashboard</h1>

            <p className="text-gray-500 mt-2">
              Welcome back, {user?.name || "Candidate"}! Track your job
              applications here.
            </p>
          </div>

          <Link
            to="/jobs"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Find More Jobs
          </Link>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          <div className="bg-white border rounded-xl p-6">
            <div className="flex justify-between items-center">
              <p className="text-gray-500">Total Applications</p>
              <BriefcaseBusiness className="text-blue-600" />
            </div>

            <h2 className="text-3xl font-bold mt-4">{applications.length}</h2>
          </div>

          <div className="bg-white border rounded-xl p-6">
            <div className="flex justify-between items-center">
              <p className="text-gray-500">Pending</p>
              <Clock className="text-yellow-600" />
            </div>

            <h2 className="text-3xl font-bold mt-4">{pendingCount}</h2>
          </div>

          <div className="bg-white border rounded-xl p-6">
            <div className="flex justify-between items-center">
              <p className="text-gray-500">Shortlisted</p>
              <CheckCircle className="text-green-600" />
            </div>

            <h2 className="text-3xl font-bold mt-4">{shortlistedCount}</h2>
          </div>

          <div className="bg-white border rounded-xl p-6">
            <div className="flex justify-between items-center">
              <p className="text-gray-500">Accepted</p>
              <User className="text-emerald-600" />
            </div>

            <h2 className="text-3xl font-bold mt-4">{acceptedCount}</h2>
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

        {/* Applications Table */}
        <div className="bg-white border rounded-xl overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold">My Applications</h2>

            <p className="text-gray-500 text-sm mt-1">
              View and track your submitted applications.
            </p>
          </div>

          {loading ? (
            <p className="text-center py-12 text-gray-500">
              Loading applications...
            </p>
          ) : applications.length === 0 ? (
            <div className="text-center py-16">
              <BriefcaseBusiness
                size={45}
                className="text-gray-300 mx-auto mb-4"
              />

              <h3 className="text-xl font-semibold">No Applications Yet</h3>

              <p className="text-gray-500 mt-2">
                Start exploring jobs and apply for opportunities.
              </p>

              <Link
                to="/jobs"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg mt-5"
              >
                Explore Jobs
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="p-5">Job Title</th>
                    <th className="p-5">Company</th>
                    <th className="p-5">Applied Date</th>
                    <th className="p-5">Status</th>
                    <th className="p-5">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {applications.map((application) => (
                    <tr
                      key={application._id}
                      className="border-t hover:bg-gray-50"
                    >
                      <td className="p-5 font-medium">
                        {application.job?.title || "Job unavailable"}
                      </td>

                      <td className="p-5 text-gray-600">
                        {application.job?.company || "-"}
                      </td>

                      <td className="p-5 text-gray-600">
                        {new Date(application.createdAt).toLocaleDateString()}
                      </td>

                      <td className="p-5">
                        <span
                          className={`px-3 py-1 rounded-full text-sm ${getStatusStyle(
                            application.status,
                          )}`}
                        >
                          {application.status}
                        </span>
                      </td>

                      <td className="p-5">
                        <div className="flex gap-3 items-center">
                          {application.job?._id && (
                            <Link
                              to={`/jobs/${application.job._id}`}
                              className="text-blue-600"
                              title="View Job"
                            >
                              <Eye size={19} />
                            </Link>
                          )}

                          <button
                            onClick={() => withdrawApplication(application._id)}
                            disabled={withdrawingId === application._id}
                            className="text-red-500 disabled:opacity-50"
                            title="Withdraw Application"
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
        </div>
      </main>

      <Footer />
    </>
  );
}

export default CandidateDashboard;
