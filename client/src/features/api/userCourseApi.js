import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const USER_COURSE_API = "http://localhost:5000/user/course";

export const userCourseApi = createApi({
  reducerPath: "userCourseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: USER_COURSE_API,
  }),
  endpoints: (builder) => ({
    getCourseDetail: builder.query({
      query: (courseId) => ({
        url: `/course-detail/${courseId}`,
        method: "GET",
      }),
    }),
    
  }),
});

export const { useGetCourseDetailQuery } = userCourseApi;
