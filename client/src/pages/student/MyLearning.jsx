import { Skeleton } from "@/components/ui/skeleton";
import React from "react";
import CourseCards from "./CourseCards";
const MyLearning = () => { 

  const myLearning = [1,2,3];
  const isLoading = false
  return (
    <div className="max-w-[80%] mx-auto my-24 text-center md:text-start px-4 md:px-0">
      <h1 className="font-bold text-2xl">MY LEARNING</h1>
      <div className="my-5">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(3)].map((_, index) => (
              <CourseSkeleton key={index} />
            ))}
          </div>
        ) : myLearning.length === 0 ? (
          <p>You are not enrolled in any course.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {myLearning.map((course, index) => (
              <CourseCards key={index}/>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyLearning;


const CourseSkeleton = () => {
  return (
    <div className="bg-white shadow-md hover:shadow-lg transition-shadow rounded-lg overflow-hidden">
      <Skeleton className="w-full h-36 bg-gray-200" />
      <div className="px-5 py-4 space-y-3">
        <Skeleton className="h-6 w-3/4 bg-gray-200" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Skeleton className="h-6 w-6 rounded-full bg-gray-200" />
            <Skeleton className="h-4 w-20 bg-gray-200" />
          </div>
          <Skeleton className="h-4 w-16 bg-gray-200" />
        </div>
        <Skeleton className="h-4 w-1/4 bg-gray-200" />
      </div>
    </div>
  );
};