import { Link } from "react-router-dom";
import { MapPin, Briefcase, IndianRupee, ArrowRight } from "lucide-react";

function JobCard({ job }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition">
      <div className="flex justify-between items-start gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-800">{job.title}</h2>

          <p className="text-blue-600 font-medium mt-2">{job.company}</p>
        </div>

        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
          {job.jobType}
        </span>
      </div>

      <div className="flex flex-wrap gap-5 mt-5 text-gray-500 text-sm">
        <span className="flex items-center gap-2">
          <MapPin size={17} />
          {job.location}
        </span>

        <span className="flex items-center gap-2">
          <Briefcase size={17} />
          {job.jobType}
        </span>

        <span className="flex items-center gap-2">
          <IndianRupee size={17} />
          {job.salary || "Not disclosed"}
        </span>
      </div>

      <p className="text-gray-600 mt-5 line-clamp-2">{job.description}</p>

      <div className="flex flex-wrap gap-2 mt-5">
        {job.skills?.slice(0, 5).map((skill, index) => (
          <span
            key={index}
            className="bg-gray-100 text-gray-700 px-3 py-1 rounded-md text-sm"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="border-t mt-6 pt-5 flex justify-between items-center">
        <span className="text-sm text-gray-400">
          {new Date(job.createdAt).toLocaleDateString()}
        </span>

        <Link
          to={`/jobs/${job._id}`}
          className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800"
        >
          View Details <ArrowRight size={17} />
        </Link>
      </div>
    </div>
  );
}

export default JobCard;
