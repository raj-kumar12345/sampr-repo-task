const Cart = require("../models/cart.model");
const Service = require("../models/service.model");


// Add Service to Cart
const addToCart = async (req, res) => {
  try {
    const { serviceId, quantity } = req.body;

    const service = await Service.findById(serviceId);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    const existingCart = await Cart.findOne({
      user: req.user.id,
      service: serviceId,
    });

    if (existingCart) {
      existingCart.quantity += quantity || 1;
      await existingCart.save();

      return res.status(200).json({
        success: true,
        message: "Cart Updated",
        cart: existingCart,
      });
    }

    const cart = await Cart.create({
      user: req.user.id,
      service: serviceId,
      quantity: quantity || 1,
    });

    return res.status(201).json({
      success: true,
      message: "Added To Cart",
      cart,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// Get Cart
const getCart = async (req, res) => {
  try {

    const cart = await Cart.find({
      user: req.user.id,
    }).populate("service");

    return res.status(200).json({
      success: true,
      cart,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// Update Cart
const updateCart = async (req, res) => {
  try {

    const { quantity } = req.body;

    const cart = await Cart.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart Item not found",
      });
    }

    cart.quantity = quantity;

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Cart Updated Successfully",
      cart,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// Remove Cart Item
const removeCart = async (req, res) => {
  try {

    const cart = await Cart.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart Item not found",
      });
    }

    await Cart.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Cart Item Removed",
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


module.exports = {
  addToCart,
  getCart,
  updateCart,
  removeCart,
};