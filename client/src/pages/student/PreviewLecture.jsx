import React from 'react'
import VideoPlayer from './videoPlayer/VideoPlayer'
import { useParams } from 'react-router-dom';
import { useGetCourseByIdQuery } from '@/features/api/courseApi';

const PreviewLecture = () => {
    const params = useParams();
    const {courseId} = params

    const {data ,isLoading , isError } = useGetCourseByIdQuery(courseId);
    if (isError) {
    return <h1>Failed to let lecture detailes</h1>;
  }
  if (isLoading) {
    return <h1>Loading...</h1>;
  }
    // console.log(data?.course.previewLectureUrl)
  return (
    <div>
        <VideoPlayer videoLink={data?.course.previewLectureUrl}/>
    </div>
  )
}

export default PreviewLecture