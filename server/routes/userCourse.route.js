import { Router } from "express";
import { getCourseById } from "../controllers/course.controller.js";
import { Course } from "../models/course.model.js";

const router = Router();

router.get("/course-detail/:courseId", getCourseById);



export default router