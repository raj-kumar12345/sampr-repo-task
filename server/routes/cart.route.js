const express = require("express");

const router = express.Router();

const {
  addToCart,
  getCart,
  updateCart,
  removeCart,
} = require("../controllers/cart.controller");
const authMiddleware = require("../middleware/auth.middleware");


router.post("/", authMiddleware, addToCart);

router.get("/", authMiddleware, getCart);

router.put("/:id", authMiddleware, updateCart);

router.delete("/:id", authMiddleware, removeCart);

module.exports = router;