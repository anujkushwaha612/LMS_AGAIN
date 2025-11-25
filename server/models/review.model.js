import mongoose from "mongoose"

const reviewSchema = new mongoose.Schema({
    reviewCreator : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
    },
    reviewCourse : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Course"
    },
    reviewContent : {
        type : String,
        required : true
    }
},{
    timestamps : true
})

export const Review = mongoose.model("Review",reviewSchema);