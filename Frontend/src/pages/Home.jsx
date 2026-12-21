import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  Users,
  Building2,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (keyword.trim()) params.set("keyword", keyword);
    if (location.trim()) params.set("location", location);

    navigate(`/jobs?${params.toString()}`);
  };

  return (
    <>
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-700 to-indigo-600 text-white">
          <div className="max-w-7xl mx-auto px-6 py-24 text-center">
            <span className="bg-white/15 px-4 py-2 rounded-full text-sm">
              Your Career Starts Here
            </span>

            <h1 className="text-4xl md:text-6xl font-bold mt-7 leading-tight">
              Find Your Dream Job
              <br />
              With JobConnect
            </h1>

            <p className="text-blue-100 mt-6 text-lg max-w-2xl mx-auto">
              Discover exciting career opportunities and connect with companies
              that match your skills and ambitions.
            </p>

            {/* Search Form */}
            <form
              onSubmit={handleSearch}
              className="bg-white rounded-xl p-3 mt-10 max-w-4xl mx-auto flex flex-col md:flex-row gap-3"
            >
              <div className="flex items-center gap-3 flex-1 px-3">
                <Search className="text-blue-600" />
                <input
                  type="text"
                  placeholder="Job title or keyword"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="w-full text-gray-800 outline-none py-3"
                />
              </div>

              <div className="flex items-center gap-3 flex-1 px-3">
                <MapPin className="text-blue-600" />
                <input
                  type="text"
                  placeholder="Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full text-gray-800 outline-none py-3"
                />
              </div>

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold"
              >
                Search Jobs
              </button>
            </form>

            <p className="text-blue-100 mt-5 text-sm">
              Popular: React Developer · MERN Stack · Python Developer ·
              Internships
            </p>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white shadow-sm rounded-xl p-7 text-center">
            <BriefcaseBusiness
              className="text-blue-600 mx-auto mb-3"
              size={35}
            />
            <h2 className="text-3xl font-bold">Find Jobs</h2>
            <p className="text-gray-500 mt-2">Explore career opportunities</p>
          </div>

          <div className="bg-white shadow-sm rounded-xl p-7 text-center">
            <Users className="text-blue-600 mx-auto mb-3" size={35} />
            <h2 className="text-3xl font-bold">Candidates</h2>
            <p className="text-gray-500 mt-2">Showcase your skills</p>
          </div>

          <div className="bg-white shadow-sm rounded-xl p-7 text-center">
            <Building2 className="text-blue-600 mx-auto mb-3" size={35} />
            <h2 className="text-3xl font-bold">Recruiters</h2>
            <p className="text-gray-500 mt-2">Find talented professionals</p>
          </div>
        </section>

        {/* Call to Action */}
        <section className="max-w-7xl mx-auto px-6 pb-16">
          <div className="bg-blue-50 rounded-2xl p-10 md:p-16 text-center">
            <h2 className="text-3xl font-bold text-gray-900">
              Ready to Start Your Career?
            </h2>

            <p className="text-gray-600 mt-4">
              Join JobConnect and discover opportunities that match your goals.
            </p>

            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-7 py-3 rounded-lg mt-7 hover:bg-blue-700"
            >
              Explore Jobs <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;
