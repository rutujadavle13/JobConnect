import { Link } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <BriefcaseBusiness className="text-blue-400" size={28} />
            <h2 className="text-2xl font-bold">JobConnect</h2>
          </div>

          <p className="text-gray-400 leading-7">
            Connecting talented candidates with great career opportunities. Find
            your next job and build your future with JobConnect.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4">Quick Links</h3>

          <div className="flex flex-col gap-3 text-gray-400">
            <Link to="/">Home</Link>
            <Link to="/jobs">Find Jobs</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4">Connect With Us</h3>

          <div className="flex gap-5 text-gray-400">
            <a href="https://github.com" target="_blank" rel="noreferrer">
              GitHub
            </a>

            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-700 text-center py-5 text-gray-400">
        © {new Date().getFullYear()} JobConnect. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
