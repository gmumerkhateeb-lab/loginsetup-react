import { Link } from "react-router-dom";

const Home = () => (
  <div className="p-8 min-h-screen text-center">
    <h1 className="text-4xl font-bold mb-4 text-red-500">
      Welcome to MyWebsite
    </h1>
    <p className="text-lg mb-6">
      Professional React Starter Template with Dashboard
    </p>
    <div className="space-x-4">
      <Link to="/services" className="bg-blue-500 text-white px-4 py-2 rounded">
        Our Services
      </Link>
      <Link to="/contact" className="bg-green-500 text-white px-4 py-2 rounded">
        Contact Us
      </Link>
    </div>
  </div>
);

export default Home;
