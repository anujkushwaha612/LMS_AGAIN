import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useCreateCommentMutation,
  useGetCommentByLectureIdQuery,
} from "@/features/api/commentApi";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";

const CommentSection = () => {
  const params = useParams();
  const { lectureId } = params;
  const [comment, setComment] = useState("");
  const [tab, setTab] = useState("comments");

  const [
    createComment,
    { data: commentData, isSuccess: commentIsSuccess, error },
  ] = useCreateCommentMutation();

  const { data, isLoading, isError, refetch } =
    useGetCommentByLectureIdQuery(lectureId);

  const handleComment = async () => {
    await createComment({ commentContent: comment, lectureId });
  };

  useEffect(() => {
    if (commentIsSuccess) {
      toast.success(commentData?.message || "comment created successfully");
      refetch();
      setComment("");
    }
    if (error) {
      toast.error(error.data?.message || "Failed to comment");
    }
  }, [commentIsSuccess, error]);
  if (isLoading) {
    return <h1>Loading...</h1>;
  }
  if (isError) {
    return <h1>Failed to load comments</h1>;
  }
  const totalComments = data?.comments.length;
  const positiveCommentsCount =
    data?.comments?.filter((comment) => comment.sentiment === "Positive")
      ?.length || 0;
  const positiveCommentPercentage = (
    (positiveCommentsCount / totalComments) *
    100
  ).toFixed(2);
  const negativeCommentPercentage = (100.0 - positiveCommentPercentage).toFixed(2);

  return (
    <div className="space-y-4">
      <div className="flex gap-8">
        <div
          onClick={() => setTab("comments")}
          className={`cursor-pointer pb-2 text-2xl font-bold ${
            tab === "comments"
              ? "border-b-2 border-blue-500 text-blue-500"
              : "text-gray-300"
          }`}
        >
          Comments
        </div>
        <div
          onClick={() => setTab("sentiment")}
          className={`cursor-pointer pb-2 text-2xl font-bold ${
            tab === "sentiment"
              ? "border-b-2 border-blue-500 text-blue-500"
              : "text-gray-300"
          }`}
        >
          Sentiment
        </div>
      </div>
      {tab === "comments" && (
        <>
          <div className="space-y-6">
            <Label htmlFor="comment">Create your comment</Label>
            <div className="flex gap-3 mt-3 items-center max-w-[1080px]">
              <Input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Post comment"
                id="comment"
                className="flex-1"
              />

              <Button
                onClick={handleComment}
                className="cursor-pointer"
                disabled={comment.trim() == ""}
              >
                Comment
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-4 max-w-[1080px]">
            {data?.comments.map((comment) => (
              <div
                key={comment._id}
                className="flex gap-3 items-start p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900"
              >
                <Avatar className="w-12 h-12">
                  <AvatarImage src={comment.commentCreator.profileUrl} />
                  <AvatarFallback className="bg-blue-600 text-white font-semibold text-base">
                    {comment.commentCreator.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                <div className="flex flex-col gap-1 flex-1">
                  <div className="flex items-center gap-2">
                    <h1 className="font-semibold text-gray-800 dark:text-gray-100">
                      {comment.commentCreator.name}
                    </h1>
                    <span className="text-sm text-gray-500">• just now</span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">
                    {comment.commentContent}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      {tab === "sentiment" && (
        <div className="flex flex-col gap-4 w-[40%]">
          {/* Positive */}
          <div className="relative border border-black rounded-2xl overflow-hidden">
            <div className="px-6 py-3 text-2xl font-bold relative z-10">
              Positive — {positiveCommentPercentage}%
            </div>
            <div
              className="absolute left-0 top-0 h-full bg-green-500 opacity-30"
              style={{ width: `${positiveCommentPercentage}%` }}
            />
          </div>

          {/* Negative */}
          <div className="relative border border-black rounded-2xl overflow-hidden">
            <div className="px-6 py-3 text-2xl font-bold relative z-10">
              Negative — {negativeCommentPercentage}%
            </div>
            <div
              className="absolute left-0 top-0 h-full bg-red-500 opacity-30"
              style={{ width: `${negativeCommentPercentage}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default CommentSection;
