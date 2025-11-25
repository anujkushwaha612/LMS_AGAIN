import {  useSelector } from "react-redux";
import CourseCard from "./CourseCards";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetCoursesQuery } from "@/features/api/courseApi";
import CourseCards from "./CourseCards";


const Courses = () => {
  const searchTerm = useSelector((state) => state.search.searchTerm);
  const { data, isLoading, isError } = useGetCoursesQuery(searchTerm);

  if (isLoading) {
    return (
      <div className="bg-gray-50 p-6 text-center">
        <h1 className="text-2xl mb-4">Loading Courses...</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, index) => (
            <CourseSkeleton key={index} className="h-64" />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="bg-gray-50">
      <div className="max-w-[80%] mx-auto p-6">
        <h2 className="text-3xl font-bold text-center">
          {searchTerm ? `Search Results for "${searchTerm}"` : "Our Courses"}
        </h2>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data?.courses.length > 0 ? (
            data.courses.map((course, index) => (
              <CourseCards key={index} course={course} />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-600">
              No courses found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Courses;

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
