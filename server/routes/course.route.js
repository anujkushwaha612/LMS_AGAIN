import { Router } from "express";

import { isAuthenticated } from "../middleware/isAuthenticated.js";
import {
  createCourse,
  createSection,
  editCourse,
  getCourseById,
  getCreatorCourses,
  addLecture,
  getSections,
  editLecture,
  removeLecture,
  getLectureById,
  togglePublishCourse,
  getPublishedCourses,
} from "../controllers/course.controller.js";
import upload from "../utils/multer.js";
import { Course } from "../models/course.model.js";

const router = Router();

router.post("/", isAuthenticated, createCourse);
router.get("/", isAuthenticated, getCreatorCourses);
// router.get("/get-course", getPublishedCourses);
router.get("/search", async (req, res) => {
  const { query } = req.query;

  let filter = { isPublished: true };

  if (query && query.trim()) {
    filter.$or = [
      { title: { $regex: query, $options: "i" } },
      { description: { $regex: query, $options: "i" } },
    ];
  }

  const courses = await Course.find(filter).populate({
    path: "creator",
    select: "name profileUrl",
  });

  res.status(200).json({ courses });
});

router.get("/:courseId/detail", getCourseById);
router.put(
  "/:courseId",
  isAuthenticated,
  upload.single("courseThumbnail"),
  editCourse
);
router.get("/:courseId", isAuthenticated, getCourseById);
router.post("/:courseId/section", isAuthenticated, createSection);
router.get("/:courseId/section", isAuthenticated, getSections);
router.post(
  "/:courseId/section/:sectionId/add-lecture",
  isAuthenticated,
  addLecture
);
router.post(
  "/:courseId/section/:sectionId/:lectureId/edit",
  isAuthenticated,
  editLecture
);
router.delete(
  "/:courseId/section/:sectionId/:lectureId/remove",
  isAuthenticated,
  removeLecture
);
router.get(
  "/:courseId/section/:sectionId/:lectureId/edit",
  isAuthenticated,
  getLectureById
);
router.route("/:courseId").patch(isAuthenticated, togglePublishCourse);
export default router;
