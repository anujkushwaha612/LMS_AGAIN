import { authApi } from "@/features/api/authApi";
import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice";
import searchReducer from "../features/searchSlice";
import { courseApi } from "@/features/api/courseApi";
import { userCourseApi } from "@/features/api/userCourseApi";
import { commentApi } from "@/features/api/commentApi";
import { cartApi } from "@/features/api/cartApi";
import { purchaseApi } from "@/features/api/purchaseApi";
import { courseProgressApi } from "@/features/api/courseProgressApi";

const rootReducer = combineReducers({
  auth: authReducer,
  search: searchReducer,
  [authApi.reducerPath]: authApi.reducer,
  [courseApi.reducerPath]: courseApi.reducer,
  [userCourseApi.reducerPath]: userCourseApi.reducer,
  [commentApi.reducerPath]: commentApi.reducer,
  [cartApi.reducerPath]: cartApi.reducer,
  [purchaseApi.reducerPath]: purchaseApi.reducer,
  [courseProgressApi.reducerPath]: courseProgressApi.reducer,
});

export default rootReducer;
