import { Edit, ChevronDown, Play, Clock, BookOpen, Plus } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useLoadUserQuery } from "@/features/api/authApi";
import { useGetCourseByIdQuery } from "@/features/api/courseApi";

const Lecture = ({ section, courseId, index }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { data: userData, isLoading: userIsLoading } = useLoadUserQuery();
  const { data: courseData, isLoading: courseIsLoading } =
    useGetCourseByIdQuery(courseId);
  const [lectureDurations, setLectureDurations] = useState({});
  const getVideoDuration = (url, lectureId) => {
    const video = document.createElement("video");
    video.preload = "metadata";

    const cleanUp = () => {
      video.onloadedmetadata = null;
      video.onerror = null;
      video.removeAttribute("src"); // Important to release resource
    };

    video.onloadedmetadata = () => {
      setLectureDurations((prev) => ({
        ...prev,
        [lectureId]: video.duration,
      }));
      cleanUp();
    };

    video.onerror = () => {
      console.error(`Could not load video metadata for ${url}`);
      cleanUp();
    };

    video.src = url;
  };
  useEffect(() => {
    section.lectures.forEach((lecture) => {
      if (lecture.videoUrl && !lectureDurations[lecture._id]) {
        getVideoDuration(lecture.videoUrl, lecture._id);
      }
    });
  }, [section.lectures]);

  if (userIsLoading || courseIsLoading) {
    return <h1>Loading...</h1>;
  }

  const admin = userData?.user._id === courseData?.course.creator._id;

  // rest of your code

  const goToAddLecture = () => {
    navigate(`/admin/course/${courseId}/section/${section._id}/add-lecture`, {
      state: { section },
    });
  };

  const handleLectureViewPage = (lecture) => {
    navigate(`/course-detail/${courseId}/${section._id}/${lecture._id}`);
  };

  const formatTime = (timeInSeconds) => {
    if (isNaN(timeInSeconds)) return "00:00";
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}`;
  };

  return (
    <Collapsible
      className="group bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-850 border border-gray-200 dark:border-gray-700 rounded-xl my-3 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
      onOpenChange={setIsOpen}
    >
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-750 border-b border-gray-200 dark:border-gray-600">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md">
              {index + 1}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <BookOpen
                  size={18}
                  className="text-blue-600 dark:text-blue-400"
                />
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">
                  Chapter {index + 1}
                </span>
              </div>
              <h1 className="font-bold text-xl text-gray-800 dark:text-gray-100 mt-1 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                {section.sectionTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {section.lectures && section.lectures.length > 0 && (
              <div className="flex items-center gap-2 bg-white dark:bg-gray-600 px-3 py-1.5 rounded-full shadow-sm">
                <Play
                  size={14}
                  className="text-green-600 dark:text-green-400"
                />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                  {section.lectures.length} lecture
                  {section.lectures.length !== 1 ? "s" : ""}
                </span>
              </div>
            )}

            <CollapsibleTrigger asChild>
              <button className="p-2 rounded-full hover:bg-white dark:hover:bg-gray-600 transition-all duration-200 group/btn">
                <ChevronDown
                  size={20}
                  className={`text-gray-700 dark:text-gray-300 group-hover/btn:text-blue-600 dark:group-hover/btn:text-blue-400 transition-all duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </CollapsibleTrigger>
          </div>
        </div>
      </div>

      <CollapsibleContent>
        <div className="px-6 py-4">
          {section.lectures && section.lectures.length > 0 ? (
            <div className="space-y-3 mb-4">
              {section.lectures.map((lecture, i) => (
                <div
                  key={lecture._id}
                  className="group/lecture flex items-center justify-between bg-white dark:bg-gray-700 px-5 py-4 rounded-lg border border-gray-100 dark:border-gray-600 hover:border-blue-200 dark:hover:border-blue-500 hover:shadow-sm transition-all duration-200"
                >
                  <div
                    onClick={() => handleLectureViewPage(lecture)}
                    className="flex items-center gap-4 cursor-pointer"
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-600 dark:to-gray-500 rounded-full flex items-center justify-center">
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                        {i + 1}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-base font-medium text-gray-800 dark:text-gray-100 group-hover/lecture:text-blue-700 dark:group-hover/lecture:text-blue-300 transition-colors">
                        {lecture.lectureTitle}
                      </span>
                      <div className="flex items-center gap-3 mt-1">
                        <div className="flex items-center gap-1">
                          <Clock size={12} className="text-gray-400" />
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {lectureDurations[lecture._id] !== undefined
                              ? `Duration ${formatTime(
                                  lectureDurations[lecture._id]
                                )}`
                              : "No video uploaded"}
                          </span>
                        </div>

                        {/* <div className="w-1 h-1 bg-gray-300 dark:bg-gray-500 rounded-full"></div>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          Video
                        </span> */}
                      </div>
                    </div>
                  </div>

                  <button
                    hidden={!admin}
                    className="p-2 rounded-lg text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-200"
                    onClick={() =>
                      navigate(
                        `/admin/course/${courseId}/section/${section._id}/${lecture._id}/edit`
                      )
                    }
                    title="Edit lecture"
                  >
                    <Edit size={18} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-3">
                <BookOpen size={24} className="text-gray-400" />
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">
                No lectures added yet
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500">
                Start building your course content
              </p>
            </div>
          )}

          <button
            hidden={!admin}
            onClick={goToAddLecture}
            className="w-full flex items-center justify-center gap-3 text-blue-600 dark:text-blue-400 font-semibold border-2 border-dashed border-blue-300 dark:border-blue-500 rounded-lg py-4 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-400 dark:hover:border-blue-400 transition-all duration-200 group/add"
          >
            <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center group-hover/add:bg-blue-200 dark:group-hover/add:bg-blue-800 transition-colors">
              <Plus size={14} className="text-blue-600 dark:text-blue-400" />
            </div>
            Add New Lecture
          </button>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

export default Lecture;
