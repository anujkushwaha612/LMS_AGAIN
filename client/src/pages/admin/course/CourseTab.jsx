import AutoGrowingTextarea from "@/components/TextEditor";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useEditCourseMutation,
  useGetCourseByIdQuery,
  usePublishCourseMutation,
} from "@/features/api/courseApi";
import { Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
AutoGrowingTextarea;
const CourseTab = () => {
  const params = useParams();
  const courseId = params.courseId;
  const [editCourse, { data, isLoading, isSuccess, error }] =
    useEditCourseMutation();
  const [input, setInput] = useState({
    courseTitle: "",
    subTitle: "",
    description: "",
    category: "",
    courseLevel: "",
    coursePrice: "",
    courseThumbnail: "",
  });
  const [publishCourse, {}] = usePublishCourseMutation();
  const {
    data: courseData,
    isLoading: courseIsLoading,
    refetch,
  } = useGetCourseByIdQuery(courseId, { refetchOnMountOrArgChange: true });
  useEffect(() => {
    if (courseData?.course) {
      const course = courseData?.course;
      setInput({
        courseTitle: course.courseTitle || "",
        subTitle: course.subTitle || "",
        description: course.description || "",
        category: course.category || "",
        courseLevel: course.courseLevel || "",
        coursePrice: course.coursePrice || "",
        courseThumbnail: course.courseThumbnail || "",
      });
    }
  }, [courseData]);
  const [previewThumbnail, setPreviewThumbnail] = useState("");
  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  const selectCategory = (value) => {
    setInput({ ...input, category: value });
  };
  const selectCourseLevel = (value) => {
    setInput({ ...input, courseLevel: value });
  };
  const selectThumbnail = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setInput({ ...input, courseThumbnail: file });
      const fileReader = new FileReader();
      fileReader.onloadend = () => {
        setPreviewThumbnail(fileReader.result);
      };
      fileReader.readAsDataURL(file);
    }
  };
  const navigate = useNavigate();

  const updateHandler = async () => {
    const formData = new FormData();
    formData.append("courseTitle", input.courseTitle);
    formData.append("subTitle", input.subTitle);
    formData.append("description", input.description);
    formData.append("category", input.category);
    formData.append("courseLevel", input.courseLevel);
    formData.append("coursePrice", input.coursePrice);
    formData.append("courseThumbnail", input.courseThumbnail);

    await editCourse({ formData, courseId });
    setTimeout(() => {
      navigate("/admin/course");
    }, 300);
  };
  useEffect(() => {
    if (input.courseThumbnail && typeof input.courseThumbnail === "string") {
      setPreviewThumbnail(input.courseThumbnail);
    }
  }, [input.courseThumbnail]);
  useEffect(() => {
    if (isSuccess) {
      toast.success(data.message || "Course updated successfully");
    }
    if (error) {
      toast.error(error.data.message || "Failed to update course");
    }
  }, [isSuccess, error]);
  if (courseIsLoading) {
    return (
      <div className="flex items-center justify-center h-[200px] w-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-3 text-primary font-medium">Loading...</span>
      </div>
    );
  }
  const publishStatusHandler = async (action) => {
    try {
      const response = await publishCourse({ courseId, query: action });
      if (response.data) {
        refetch();
        toast.success(response.data.message);
      }
    } catch (error) {
      toast.error("Failed to publish or unpublish course");
    }
  };
  console.log(courseData);
  return (
    <Card>
      <CardHeader className="flex flex-row justify-between">
        <div>
          <CardTitle>Basic Course Information</CardTitle>
          <CardDescription>
            Make changes to your courses here. CLick save when you're done.
          </CardDescription>
        </div>
        <div className="flex items-center gap-4">
          <Button
            disabled={
              !courseData?.course.sections.length ||
              !courseData.course.sections.some(
                (section) => section.lectures.length
              )
            }
            variant="outline"
            onClick={() =>
              publishStatusHandler(
                courseData?.course.isPublished ? "false" : "true"
              )
            }
          >
            {courseData?.course.isPublished ? "Unpublished" : "Publish"}
          </Button>
          <Button>Remove Course</Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4 mt-5">
          <div className="flex flex-col gap-2">
            <Label>Title</Label>
            <Input
              type="text"
              value={input.courseTitle}
              onChange={changeEventHandler}
              name="courseTitle"
              placeholder="Ex. Full Stack Development"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Subtitle</Label>
            <Input
              type="text"
              name="subTitle"
              value={input.subTitle}
              onChange={changeEventHandler}
              placeholder="Ex. Become a Full Stack Developer from zero to hero in 6 months."
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Description</Label>
            <AutoGrowingTextarea input={input} setInput={setInput} />
          </div>
          <div className="flex items-center gap-5">
            <div className="flex flex-col gap-2">
              <Label>Category</Label>
              <Select value={input.category} onValueChange={selectCategory}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Next JS">Next JS</SelectItem>
                  <SelectItem value="Data Science">Data Science</SelectItem>
                  <SelectItem value="Frontend Development">
                    Frontend Development
                  </SelectItem>
                  <SelectItem value="Fullstack Development">
                    Fullstack Development
                  </SelectItem>
                  <SelectItem value="MERN Stack Development">
                    MERN Stack Development
                  </SelectItem>
                  <SelectItem value="Javascript">Javascript</SelectItem>
                  <SelectItem value="Python">Python</SelectItem>
                  <SelectItem value="Docker">Docker</SelectItem>
                  <SelectItem value="MongoDB">MongoDB</SelectItem>
                  <SelectItem value="HTML">HTML</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Course Level</Label>
              <Select
                value={input.courseLevel}
                onValueChange={selectCourseLevel}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Price (in INR)</Label>
              <Input
                type="number"
                name="coursePrice"
                value={input.coursePrice}
                onChange={changeEventHandler}
                placeholder="199"
                className="w-fit"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label>Course Thumbnail</Label>
            <Input
              onChange={selectThumbnail}
              type="file"
              accept="image/*"
              className="w-fit"
            />
            {previewThumbnail && (
              <img
                src={previewThumbnail}
                alt="Course Thumbnail"
                className="w-64 my-2"
              />
            )}
          </div>
          <div className="flex gap-4">
            <Button
              className="cursor-pointer px-5 py-2"
              onClick={() => navigate("/admin/course")}
              variant="outline"
            >
              Cancel
            </Button>
            <Button
              onClick={updateHandler}
              className="cursor-pointer px-5 py-2"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-1 h-4 w-4 animate-spin" /> Please wait
                </>
              ) : (
                "Save"
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CourseTab;
