import { Router } from "express";
import { isAuthenticated } from "../middleware/isAuthenticated.js";
import { createComment, getCommentByLectureId } from "../controllers/comment_review.controller.js";

const router = Router();

router.post("/:lectureId" , isAuthenticated , createComment)
router.get("/:lectureId" , isAuthenticated , getCommentByLectureId)

export default router

