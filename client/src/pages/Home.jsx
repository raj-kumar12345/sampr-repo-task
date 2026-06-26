import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-[90vh] flex items-center bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col-reverse md:flex-row items-center justify-between gap-10">

        {/* Left Content */}
        <div className="flex-1">
          <h1 className="text-5xl font-bold leading-tight">
            Book Professional
            <span className="text-blue-600"> Home Services</span>
          </h1>

          <p className="text-gray-600 mt-6 text-lg">
            Find trusted professionals for cleaning, plumbing,
            electrician, AC repair and many more services.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              to="/services"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Explore Services
            </Link>

            <Link
              to="/register"
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1">
          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800"
            alt="Home Services"
            className="rounded-xl shadow-lg w-full"
          />
        </div>

      </div>
    </div>
  );
};

export default Home;