import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const COURSE_API = "http://localhost:5000/admin/course";

export const courseApi = createApi({
  reducerPath: "courseApi",
  tagTypes: ["CreatorCourses", "LectureAdded"],
  baseQuery: fetchBaseQuery({
    baseUrl: COURSE_API,
    credentials: "include",
  }),
  endpoints: (builder) => ({
    createCourse: builder.mutation({
      query: ({ courseTitle, category, videoInfo }) => ({
        url: "",
        method: "POST",
        body: { courseTitle, category, videoInfo },
      }),
      invalidatesTags: ["CreatorCourses"],
    }),
    getCreatorCourse: builder.query({
      query: () => ({
        url: "",
        method: "GET",
      }),
      providesTags: ["CreatorCourses"],
    }),
    editCourse: builder.mutation({
      query: ({ formData, courseId }) => ({
        url: `/${courseId}`,
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: ["CreatorCourses"],
    }),
    getCourseById: builder.query({
      query: (courseId) => ({
        url: `/${courseId}` || `/${courseId}/deatil`,
        method: "GET",
      }),
    }),
    createSection: builder.mutation({
      query: ({ sectionTitle, courseId }) => ({
        url: `/${courseId}/section`,
        method: "POST",
        body: { sectionTitle },
      }),
    }),
    getAllSections: builder.query({
      query: (courseId) => ({
        url: `/${courseId}/section`,
        method: "GET",
      }),
      providesTags: ["LectureAdded"],
    }),
    createLecture: builder.mutation({
      query: ({ lectureTitle, sectionId, courseId }) => ({
        url: `/${courseId}/section/${sectionId}/add-lecture`,
        method: "POST",
        body: { lectureTitle },
      }),
      invalidatesTags: ["LectureAdded"],
    }),
    editLecture: builder.mutation({
      query: ({
        lectureTitle,
        videoInfo,
        isPreviewFree,
        courseId,
        sectionId,
        lectureId,
      }) => ({
        url: `/${courseId}/section/${sectionId}/${lectureId}/edit`,
        method: "POST",
        body: { lectureTitle, videoInfo, isPreviewFree },
      }),
      invalidatesTags: ["LectureAdded"],
    }),
    removeLecture: builder.mutation({
      query: ({ courseId, sectionId, lectureId }) => ({
        url: `/${courseId}/section/${sectionId}/${lectureId}/remove`,
        method: "DELETE",
      }),
      invalidatesTags: ["LectureAdded"],
    }),
    getLectureById: builder.query({
      query: ({ courseId, sectionId, lectureId }) => ({
        url: `/${courseId}/section/${sectionId}/${lectureId}/edit`,
        method: "GET",
      }),
    }),
    publishCourse: builder.mutation({
      query: ({ courseId, query }) => ({
        url: `/${courseId}?publish=${query}`,
        method: "PATCH",
      }),
    }),
    getCourses: builder.query({
      query: (searchTerm = "") => ({
        url: `/search${searchTerm ? `?query=${searchTerm}` : ""}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useCreateCourseMutation,
  useGetCreatorCourseQuery,
  useEditCourseMutation,
  useGetCourseByIdQuery,
  useCreateSectionMutation,
  useGetAllSectionsQuery,
  useCreateLectureMutation,
  useEditLectureMutation,
  useRemoveLectureMutation,
  useGetLectureByIdQuery,
  usePublishCourseMutation,
  useGetCoursesQuery
} = courseApi;
