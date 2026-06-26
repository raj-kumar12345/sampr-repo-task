import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "../api/axios";
import { setServices } from "../redux/serviceSlice";
import ServiceCard from "../components/ServiceCard";

const Services = () => {
  const dispatch = useDispatch();

  const { services } = useSelector((state) => state.services);

  const [loading, setLoading] = useState(true);

  const getServices = async () => {
    try {
      const res = await axios.get("/services");

      console.log("API Response:", res.data);

      // Handle different backend response formats
      const data = Array.isArray(res.data)
        ? res.data
        : res.data.services || [];

      dispatch(setServices(data));
    } catch (error) {
      console.log(error);

      dispatch(setServices([]));

      alert(
        error.response?.data?.message ||
          "Failed to fetch services"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getServices();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-2xl font-bold">
          Loading...
        </h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">

      <h1 className="text-4xl font-bold text-center mb-10">
        Our Services
      </h1>

      {services.length === 0 ? (
        <div className="text-center text-xl">
          No Services Found
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard
              key={service._id}
              service={service}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Services;