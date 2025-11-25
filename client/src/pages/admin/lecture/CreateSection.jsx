import React from "react";
import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Layers,
  Loader2,
  Plus,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { useNavigate, useParams } from "react-router-dom";
import {
  useCreateSectionMutation,
  useGetAllSectionsQuery,
} from "@/features/api/courseApi";
import Lecture from "./Lecture";

const CreateSection = () => {
  const params = useParams();
  const courseId = params.courseId;
  const [sectionTitle, setSectionTitle] = useState("");
  const [createSection, { data, isLoading, isSuccess, error }] =
    useCreateSectionMutation();
  const {
    data: sectionData,
    isLoading: sectionIsLoading,
    isSuccess: sectionIsSuccess,
    error: sectionError,
    refetch,
  } = useGetAllSectionsQuery(courseId);

  const createSectionHandler = async () => {
    await createSection({ sectionTitle, courseId });
  };

  const navigate = useNavigate();
  useEffect(() => {
    if (isSuccess) {
      refetch();
      setSectionTitle("");
      toast.success(data.message || "Section created successfully");
    }
    if (error) {
      toast.error(error.data.message || "Failed to create course");
    }
  }, [isSuccess, error]);
  if (isLoading) {
    return <h1>Loading....</h1>;
  }
  return (
    <div className="flex-1 mx-5">
      <div className=" bg-gray-50 dark:bg-gray-900">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 sticky top-0 z-10">
          <div className="max-w-6xl mx-auto">
            <button
              // onClick={handleBack}
              className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors mb-3"
            >
              <ArrowLeft size={16} />
              <span className="text-sm font-medium">Back to Course</span>
            </button>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-gray-700 to-black rounded-xl flex items-center justify-center">
                <Layers size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                  Course Structure
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Organize your content into sections and build engaging
                  learning experiences
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Create Section Card */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-750 px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-800 dark:bg-gray-600 rounded-lg flex items-center justify-center">
                    <Plus size={16} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                      Add New Section
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Create a new chapter to organize your lectures effectively
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label
                      htmlFor="sectionTitle"
                      className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2"
                    >
                      <BookOpen size={16} />
                      Section Title *
                    </Label>
                    <Input
                      id="sectionTitle"
                      type="text"
                      value={sectionTitle}
                      onChange={(e) => setSectionTitle(e.target.value)}
                      placeholder="e.g., Getting Started with React Fundamentals"
                      className="w-full h-12 text-base border-gray-300 dark:border-gray-600 focus:border-gray-500 focus:ring-gray-500 dark:focus:border-gray-400 dark:focus:ring-gray-400"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                      <AlertCircle size={12} />
                      Choose a descriptive title that clearly indicates the
                      learning objective
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      onClick={() => navigate(-1)}
                      variant="outline"
                      className="flex-none h-12 px-6 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Back to Course
                    </Button>
                    <Button
                      onClick={createSectionHandler}
                      disabled={isLoading || !sectionTitle.trim()}
                      className="flex-1 sm:flex-none h-12 px-8 bg-gray-800 hover:bg-black dark:bg-gray-700 dark:hover:bg-gray-600 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Creating Section...
                        </>
                      ) : (
                        <>
                          <Plus className="mr-2 h-4 w-4" />
                          Create Section
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="mt-10">
          {sectionIsLoading ? (
            <p>Loading sections...</p>
          ) : sectionError ? (
            <p>Failed to load sections.</p>
          ) : sectionData.sections.length === 0 ? (
            <p>No lectures availabe</p>
          ) : (
            sectionData.sections.map((section, index) => (
              <Lecture
                key={section._id}
                section={section}
                courseId={courseId}
                index={index}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateSection;
