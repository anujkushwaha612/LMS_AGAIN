import { Comment } from "../models/comment.model.js";
import axios from "axios";
export const createComment = async (req, res) => {
  try {
    const { commentContent } = req.body;
    const { lectureId } = req.params;
    if (!commentContent || !lectureId) {
      return res.status(404).json({
        message: "Lecture not found",
      });
    }

     const sentimentResponse = await axios.post("http://localhost:8000/predict", {
      text: commentContent,
    });

    const sentiment = sentimentResponse.data.sentiment; 

    const comment = await Comment.create({
      commentContent,
      commentCreator: req.id,
      commentLecture: lectureId,
      sentiment : sentiment
    });

    return res.status(201).json({
      comment,
      message: "Comment created successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create comment",
      success: false,
    });
  }
};

export const getCommentByLectureId = async (req, res) => {
  try {
    const { lectureId } = req.params;

    const comments = await Comment.find({ commentLecture: lectureId })
      .populate({
        path: "commentCreator",
        select: "name profileUrl",
      })
      .sort({
        createdAt: -1,
      });
    return res.status(200).json({
      comments,
      message: "Comments fetched successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to fetch comments",
    });
  }
};
