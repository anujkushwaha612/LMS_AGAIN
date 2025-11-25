import { Router } from "express";
import { isAuthenticated } from "../middleware/isAuthenticated.js";
import { addToCart, getCartCourses, removeFromCart } from "../controllers/cart.controller.js";

const router = Router();

router.post("/" , isAuthenticated , addToCart)
router.get("/" , isAuthenticated , getCartCourses)
router.delete("/", isAuthenticated , removeFromCart)

export default router