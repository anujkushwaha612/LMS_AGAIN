import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BASE_URL = "http://localhost:5000/user/comment/lecture";

export const commentApi = createApi({
    reducerPath : "commentApi",
    baseQuery : fetchBaseQuery({
        baseUrl : BASE_URL,
        credentials : "include"
    }),
    endpoints : (builder) => ({
        createComment : builder.mutation({
            query : ({commentContent , lectureId}) => ({
                url : `/${lectureId}`,
                method : "POST",
                body : {commentContent}
            })
        }),
        getCommentByLectureId : builder.query({
            query : (lectureId) => ({
                url : `/${lectureId}`,
                method : "GET",
            })
        })
    })
})

export const {
    useCreateCommentMutation,
    useGetCommentByLectureIdQuery
} = commentApi