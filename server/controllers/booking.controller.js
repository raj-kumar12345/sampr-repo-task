const Booking = require("../models/booking.model");
const Service = require("../models/service.model");


const createBooking = async (req, res) => {
  try {
    const {
      serviceId,
      bookingDate,
      quantity,
    } = req.body;

    const service = await Service.findById(serviceId);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    const booking = await Booking.create({
      user: req.user.id,
      service: serviceId,
      bookingDate,
      quantity,
      totalPrice: service.price * quantity,
    });

    return res.status(201).json({
      success: true,
      message: "Booking Created",
      booking,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};






const getBookings = async (req, res) => {
  try {

    const bookings = await Booking.find({
      user: req.user.id,
    })
      .populate("service");

    return res.status(200).json({
      success: true,
      bookings,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};



const getBookingById = async (req, res) => {
  try {

    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user.id,
    }).populate("service");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    return res.status(200).json({
      success: true,
      booking,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};




const confirmBooking = async (req, res) => {
  try {

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    booking.confirmed = true;
    booking.status = "Confirmed";

    await booking.save();

    return res.status(200).json({
      success: true,
      message: "Booking Confirmed",
      booking,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};




const updateBookingStatus = async (req, res) => {
  try {

    const { status } = req.body;

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    booking.status = status;

    await booking.save();

    return res.status(200).json({
      success: true,
      message: "Booking Updated",
      booking,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};






module.exports = {
  createBooking,
  getBookings,
  getBookingById,
  confirmBooking,
  updateBookingStatus,
};