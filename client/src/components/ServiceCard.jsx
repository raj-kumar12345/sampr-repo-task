import { Link } from "react-router-dom";

const ServiceCard = ({ service }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">

      {/* Image */}
      <img
        src={service.image}
        alt={service.title}
        className="w-full h-52 object-cover"
      />

      {/* Content */}
      <div className="p-5">

        <h2 className="text-xl font-bold">
          {service.title}
        </h2>

        <p className="text-gray-500 mt-2 line-clamp-2">
          {service.description}
        </p>

        {/* Category */}
        <div className="mt-3">
          <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
            {service.category}
          </span>
        </div>

        {/* Duration & Price */}
        <div className="flex justify-between mt-5">

          <div>
            <p className="text-gray-500 text-sm">
              Duration
            </p>

            <p className="font-semibold">
              {service.duration} min
            </p>
          </div>

          <div className="text-right">
            <p className="text-gray-500 text-sm">
              Price
            </p>

            <p className="text-green-600 text-lg font-bold">
              ₹ {service.price}
            </p>
          </div>

        </div>

        {/* Status */}
        <div className="mt-4">
          <span
            className={`px-3 py-1 rounded-full text-sm ${
              service.status === "Active"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {service.status}
          </span>
        </div>

        {/* View Details */}
        <Link
          to={`/services/${service._id}`}
          className="block mt-6 bg-blue-600 hover:bg-blue-700 text-white text-center py-2 rounded-lg"
        >
          View Details
        </Link>

      </div>
    </div>
  );
};

export default ServiceCard;