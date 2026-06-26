const Service = require("../models/service.model");
const sendToImgKit = require("../service/storage.service");

const createService = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      duration,
      price,
      status,
    } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    // Upload image to ImageKit
    const uploadedImage = await sendToImgKit(
      req.file.buffer,
      Date.now() + "-" + req.file.originalname
    );

    // Create service
    const service = await Service.create({
      title,
      description,
      category,
      image: uploadedImage.url,
      duration,
      price,
      status,
    });

    return res.status(201).json({
      success: true,
      message: "Service Created Successfully",
      service,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const getAllServices = async (req, res) => {
  try {
    const services = await Service.find();

    return res.status(200).json({
      success: true,
      count: services.length,
      services,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const getServiceById = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await Service.findById(id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    return res.status(200).json({
      success: true,
      service,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const updateService = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await Service.findById(id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    const {
      title,
      description,
      category,
      duration,
      price,
      status,
    } = req.body;

    if (req.file) {
      const uploadedImage = await sendToImgKit(
        req.file.buffer,
        Date.now() + "-" + req.file.originalname
      );

      service.image = uploadedImage.url;
    }

    service.title = title || service.title;
    service.description = description || service.description;
    service.category = category || service.category;
    service.duration = duration || service.duration;
    service.price = price || service.price;
    service.status = status || service.status;

    await service.save();

    return res.status(200).json({
      success: true,
      message: "Service Updated Successfully",
      service,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



const deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await Service.findById(id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    await Service.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Service Deleted Successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


module.exports = { createService , getAllServices, getServiceById ,updateService,deleteService};