import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "../api/axios";

const ServiceDetails = () => {
const { id } = useParams();

if (!id) {
  return <div>Invalid Service ID</div>;
}  const navigate = useNavigate();

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  // GET SINGLE SERVICE
  const getService = async () => {
  try {
    const res = await axios.get(`/services/${id}`);

    console.log("SERVICE API RESPONSE:", res.data);

    const serviceData =
      res.data.service ||
      res.data.data ||
      res.data;

    setService(serviceData);
  } catch (error) {
    alert(error.response?.data?.message || "Failed to fetch service");
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    getService();
  }, [id]);

  // ADD TO CART
const addToCart = async () => {
  try {
const serviceId = service?._id || service?.id;
    if (!serviceId) {
      return alert("Invalid service ID");
    }

    const payload = {
      serviceId,
      quantity: quantity || 1,
    };

    console.log("CART PAYLOAD:", payload);

    await axios.post("/cart", payload);

    alert("Service Added To Cart");
    navigate("/cart");
  } catch (error) {
    console.log(error);
    alert(error.response?.data?.message || "Add to cart failed");
  }
};


  // BOOK SERVICE
  const bookService = async () => {
  try {
    await axios.post("/bookings", {
      serviceId: service._id,
      quantity,
      bookingDate: new Date(), // ✅ ADD THIS
    });

    alert("Booking Created Successfully");
    navigate("/bookings");
  } catch (error) {
    alert(error.response?.data?.message || "Booking Failed");
  }
};

  // LOADING STATE
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h2 className="text-2xl font-semibold">Loading...</h2>
      </div>
    );
  }

  // NOT FOUND STATE
  if (!service) {
    return (
      <div className="text-center py-20 text-xl">
        Service Not Found
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-10 px-5">

      <div className="grid md:grid-cols-2 gap-10">

        {/* IMAGE */}
        <img
          src={service.image}
          alt={service.title}
          className="rounded-lg shadow-lg w-full h-[450px] object-cover"
        />

        {/* DETAILS */}
        <div>

          <h1 className="text-4xl font-bold">
            {service.title}
          </h1>

          <p className="text-gray-500 mt-5">
            {service.description}
          </p>

          <div className="mt-8 space-y-4">

            <p>
              <strong>Category :</strong> {service.category}
            </p>

            <p>
              <strong>Duration :</strong> {service.duration} min
            </p>

            <p>
              <strong>Status :</strong> {service.status}
            </p>

            <p className="text-3xl font-bold text-green-600">
              ₹ {service.price}
            </p>

          </div>

          {/* QUANTITY */}
          <div className="mt-6">
            <label className="block mb-2 font-medium">
              Quantity
            </label>

            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) =>
                setQuantity(Number(e.target.value))
              }
              className="border rounded p-2 w-24"
            />
          </div>

          {/* BUTTONS */}
          <div className="flex gap-4 mt-8">

            <button
              onClick={addToCart}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
            >
              Add To Cart
            </button>

            <button
              onClick={bookService}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
            >
              Book Now
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ServiceDetails;