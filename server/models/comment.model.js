import mongoose from "mongoose"

const commentSchema = new mongoose.Schema({
    commentCreator : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
    },
    commentLecture : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Lecture"
    },
    commentContent : {
        type : String,
        required : true
    },
    sentiment : {
        type : String,
    }
},{
    timestamps : true
})

export const Comment = mongoose.model("Comment",commentSchema);