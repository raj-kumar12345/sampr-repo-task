import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";

const AdminDashboard = () => {
  const [services, setServices] = useState([]);

  const getServices = async () => {
    try {
      const res = await axios.get("/services");
      setServices(res.data.services);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to fetch services");
    }
  };

  useEffect(() => {
    getServices();
  }, []);

  const deleteService = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`/services/delete/${id}`);

      alert("Service Deleted Successfully");

      getServices();
    } catch (error) {
      alert(error.response?.data?.message || "Delete Failed");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Admin Dashboard
        </h1>

        <Link
          to="/admin/add-service"
          className="bg-green-600 text-white px-5 py-2 rounded"
        >
          + Add Service
        </Link>

      </div>

      <div className="overflow-x-auto bg-white rounded-lg shadow">

        <table className="w-full">

          <thead className="bg-blue-600 text-white">

            <tr>
              <th className="p-4">Image</th>
              <th className="p-4">Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Duration</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>

          </thead>

          <tbody>

            {services.map((service) => (
              <tr
                key={service._id}
                className="border-b text-center"
              >
                <td className="p-3">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-20 h-20 object-cover rounded mx-auto"
                  />
                </td>

                <td>{service.title}</td>

                <td>{service.category}</td>

                <td>₹ {service.price}</td>

                <td>{service.duration} min</td>

                <td>{service.status}</td>

                <td className="space-x-2">

                  <Link
                    to={`/admin/update-service/${service._id}`}
                    className="bg-yellow-500 text-white px-3 py-2 rounded"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteService(service._id)}
                    className="bg-red-600 text-white px-3 py-2 rounded"
                  >
                    Delete
                  </button>

                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>
    </div>
  );
};

export default AdminDashboard;