import { useGetLectureByIdQuery } from "@/features/api/courseApi";
import React from "react";
import { useParams } from "react-router-dom";
import VideoPlayer from "./videoPlayer/VideoPlayer";

const LectureViewPage = () => {
  const params = useParams();
  const { courseId, sectionId, lectureId } = params;

  const { data , isError , isLoading } = useGetLectureByIdQuery({ courseId, sectionId, lectureId });
  if (isError) {
    return <h1>Failed to let lecture detailes</h1>;
  }
  if (isLoading) {
    return <h1>Loading...</h1>;
  }
//   console.log(data?.lecture.videoUrl);
  return (
    <div>
        <VideoPlayer videoLink={data?.lecture.videoUrl}/>
    </div>
  )
};

export default LectureViewPage;
