import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "../api/axios";
import { setBookings } from "../redux/bookingSlice";

const Bookings = () => {
  const dispatch = useDispatch();

  const { bookings } = useSelector((state) => state.bookings);

  const getBookings = async () => {
    try {
      const res = await axios.get("/bookings");

      dispatch(setBookings(res.data.bookings));
    } catch (error) {
      alert(
        error.response?.data?.message || "Failed to fetch bookings"
      );
    }
  };

  useEffect(() => {
    getBookings();
  }, []);

  if (bookings.length === 0) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <h2 className="text-2xl font-semibold">
          No Bookings Found
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      <h1 className="text-4xl font-bold mb-10">
        My Bookings
      </h1>

      <div className="space-y-6">
        {bookings.map((booking) => (
          <div
            key={booking._id}
            className="bg-white rounded-lg shadow-md p-6"
          >
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <img
                  src={booking.service.image}
                  alt={booking.service.title}
                  className="w-full h-60 object-cover rounded-lg"
                />
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl font-bold">
                  {booking.service.title}
                </h2>

                <p>
                  <strong>Category:</strong>{" "}
                  {booking.service.category}
                </p>

                <p>
                  <strong>Duration:</strong>{" "}
                  {booking.service.duration} mins
                </p>

                <p>
                  <strong>Price:</strong> ₹
                  {booking.service.price}
                </p>

                <p>
                  <strong>Quantity:</strong>{" "}
                  {booking.quantity}
                </p>

                <p>
                  <strong>Total:</strong> ₹
                  {booking.service.price *
                    booking.quantity}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    className={`font-semibold ${
                      booking.status === "Completed"
                        ? "text-green-600"
                        : booking.status === "Pending"
                        ? "text-yellow-500"
                        : "text-blue-600"
                    }`}
                  >
                    {booking.status}
                  </span>
                </p>

                <p>
                  <strong>Confirmed:</strong>{" "}
                  {booking.isConfirmed ? "Yes" : "No"}
                </p>

                <p className="text-gray-500">
                  Booked on{" "}
                  {new Date(
                    booking.createdAt
                  ).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bookings;