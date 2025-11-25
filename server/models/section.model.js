import mongoose from "mongoose";
import { Lecture } from "./lecture.model.js";

const sectionSchema = new mongoose.Schema(
  {
    sectionTitle: {
      type: String,
      required: true,
    },
    lectures: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: Lecture,
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const Section = mongoose.model("Section", sectionSchema);
