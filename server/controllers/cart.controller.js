import { Cart } from "../models/addToCart.model.js";
import { User } from "../models/user.model.js";

export const addToCart = async (req, res) => {
  try {
    const { courseId } = req.body;
    if (!courseId) {
      return res.status(404).json({
        message: "Course not found",
      });
    }
    const productAdded = await Cart.create({
      user: req.id,
      course: courseId,
    });

    return res.status(201).json({
      productAdded,
      message: "Course added to cart",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      messgae: "Failed to add to cart",
    });
  }
};

export const getCartCourses = async (req, res) => {
  try {
    const userId = req.id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "No user found" });
    }

    const cartItems = await Cart.find({ user: userId }).populate("course");

    return res.status(200).json({ cartItems });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Failed to get cart items" });
  }
};

export const removeFromCart = async (req, res) => {
  try {
    const userId = req.id;
    const { courseId } = req.body;

    if (!courseId) {
      return res.status(400).json({
        message: "Course ID is required",
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        message: "No user found",
      });
    }

    const itemToRemove = await Cart.findOneAndDelete({
      user: userId,
      course: courseId,
    });

    if (!itemToRemove) {
      return res.status(404).json({
        message: "Item not found in cart",
      });
    }

    return res.status(200).json({
      message: "Course removed from cart successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to remove from cart",
    });
  }
};
