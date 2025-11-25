// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   useCreateLectureMutation,
// } from "@/features/api/courseApi";
// import { Loader2 } from "lucide-react";
// import React, { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { toast } from "sonner";

// const AddLecture = () => {
// const navigate = useNavigate();
// const params = useParams();
// const courseId = params.courseId;
// const sectionId = params.sectionId;

// const [lectureTitle, setLectureTitle] = useState("");

// const [createLecture, { data, isSuccess, isLoading, error }] =
//   useCreateLectureMutation();
// const createLectureHandler = async () => {
//   await createLecture({ lectureTitle, courseId, sectionId });
//   setTimeout(() => {
//     navigate(`/admin/course/${courseId}/section`);
//   }, 300);
// };
// useEffect(() => {
//   if (isSuccess) {
//     toast.success(data.message || "Lecture created successfully");
//   }
//   if (error) {
//     toast.error(data.error.messgae || "Failed to create the lecture.");
//   }
// }, [isSuccess, error]);
//   return (
//     <div>
//       <div className="flex-1 mx-5">
//         <div className="mb-4">
//           <h1 className="font-bold text-2xl">
//             Let's add lectures, add some basic details for your new lecture
//           </h1>
//           <p className="text-md">
//             Lorem, ipsum dolor sit amet consectetur adipisicing elit. Possimus,
//             laborum!
//           </p>
//           <div className="mt-5 flex flex-col gap-6">
//             <div className="flex flex-col gap-2">
//               <Label>Title</Label>
//               <Input
//                 type="text"
//                 value={lectureTitle}
//                 onChange={(e) => setLectureTitle(e.target.value)}
//                 placeholder="Lecture Title"
//               />
//             </div>
//             <div className="flex gap-4">
//               <Button
//                 // onClick={() => navigate(`/admin/course/${courseId}`)}
//                 onClick={() => navigate(-1)}
//                 variant="outline"
//                 className="px-5 py-2"
//               >
//                 Back to Course
//               </Button>
//               <Button
//                 onClick={createLectureHandler}
//                 disabled={isLoading}
//                 className="px-5 py-2"
//               >
//                 {isLoading ? (
//                   <>
//                     <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                     Please wait
//                   </>
//                 ) : (
//                   "Create Lecture"
//                 )}
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AddLecture;

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useCreateLectureMutation,
} from "@/features/api/courseApi";
import {
  Loader2,
  ArrowLeft,
  BookOpen,
  Plus,
  Video,
  FileText,
  Clock,
  Users,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { toast } from "sonner";

const AddLecture = () => {
  const [lectureTitle, setLectureTitle] = useState("");
  const navigate = useNavigate();
  const params = useParams();
  const courseId = params.courseId;
  const sectionId = params.sectionId;
  const lectureId = params.lectureId;
  console.log(lectureId)
  const location = useLocation();
  const { section } = location.state || {};
  // console.log(section)

  const [createLecture, { data, isSuccess, isLoading, error }] =
    useCreateLectureMutation();
  const createLectureHandler = async () => {
    console.log(lectureTitle);
    await createLecture({ lectureTitle, courseId, sectionId });
    setTimeout(() => {
      navigate(`/admin/course/${courseId}/section`);
    }, 300);
  };
  useEffect(() => {
    if (isSuccess) {
      toast.success(data.message || "Lecture created successfully");
    }
    if (error) {
      toast.error(data.error.messgae || "Failed to create the lecture.");
    }
  }, [isSuccess, error]);
 
  

  return (
    <div className="bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors mb-3"
          >
            <ArrowLeft size={16} />
            <span className="text-sm font-medium">Back to Course</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <Plus size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                Create New Lecture
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Add engaging content to help your students learn effectively
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Lecture Details
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Provide basic information about your lecture to get started
                </p>
              </div>

              <div className="space-y-6">
                {/* Title Input */}
                <div className="space-y-2">
                  <Label
                    htmlFor="lectureTitle"
                    className="text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    Lecture Title *
                  </Label>
                  <Input
                    id="lectureTitle"
                    type="text"
                    value={lectureTitle}
                    onChange={(e) => setLectureTitle(e.target.value)}
                    placeholder="e.g., Introduction to React Hooks"
                    className="w-full h-12 text-base border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-500 dark:focus:border-blue-400 dark:focus:ring-blue-400"
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Choose a clear, descriptive title that helps students
                    understand the content
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button
                    onClick={() => navigate(-1)}
                    variant="outline"
                    className="flex-1 sm:flex-none h-12 px-6 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Cancel
                  </Button>
                  <Button
                    onClick={createLectureHandler}
                    disabled={isLoading || !lectureTitle.trim()}
                    className="flex-1 sm:flex-none h-12 px-8 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      <>
                        <Plus className="mr-2 h-4 w-4" />
                        Create Lecture
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Next Steps Card */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <BookOpen size={16} className="text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                  What's Next?
                </h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-white dark:bg-gray-700 rounded-full flex items-center justify-center border border-blue-200 dark:border-blue-700 mt-0.5">
                    <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      1
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      Upload Video Content
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Add your lecture video or presentation
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-white dark:bg-gray-700 rounded-full flex items-center justify-center border border-blue-200 dark:border-blue-700 mt-0.5">
                    <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      2
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      Add Resources
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Include notes, slides, or additional materials
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-white dark:bg-gray-700 rounded-full flex items-center justify-center border border-blue-200 dark:border-blue-700 mt-0.5">
                    <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      3
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      Publish & Share
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Make your lecture available to students
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Card */}
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Course Progress
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Video
                      size={16}
                      className="text-blue-600 dark:text-blue-400"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Total Lectures
                    </span>
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {section.lectures.length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock
                      size={16}
                      className="text-green-600 dark:text-green-400"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Total Duration
                    </span>
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    2h 45m
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users
                      size={16}
                      className="text-purple-600 dark:text-purple-400"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Enrolled
                    </span>
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    245
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddLecture;
