import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  IndianRupee,
  Clock,
  Users,
  Star,
  PlayCircle,
  Download,
  BookOpen,
  Award,
  Globe,
  Calendar,
  CheckCircle,
  Heart,
  Share2,
  ArrowLeft,
  Video,
  FileText,
  Code,
  Zap,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useGetCourseDetailQuery } from "@/features/api/userCourseApi";
import WhatYouWillLearnSection from "./WhatYouWillLearnSection";
import RequirementsSection from "./RequirementsSection";
import Lecture from "../admin/lecture/Lecture";
import { useGetCourseDetailWithStatusQuery } from "@/features/api/purchaseApi";
import BuyCourseButton from "@/components/BuyCourseButton";

const CourseDetailPage = () => {
  const navigate = useNavigate();
  const params = useParams();
  const { courseId } = params;

  // const { data, isLoading, isError } = useGetCourseDetailQuery(courseId);
  const { data, isLoading, isError } =
    useGetCourseDetailWithStatusQuery(courseId);

  // Mock course data - replace with your actual course data
  const [course] = useState({
    _id: "1",
    courseTitle:
      "Complete React Developer Course with Redux, Hooks & Context API",
    courseDescription:
      "Master React development from beginner to advanced level. Learn hooks, context API, Redux, and build real-world projects that will land you a job as a React developer.",
    courseThumbnail:
      "https://img-c.udemycdn.com/course/750x422/3873464_403c_3.jpg",
    coursePrice: 2999,
    courseLevel: "Intermediate",
    category: "Frontend Development",
    creator: {
      name: "John Doe",
      profileUrl: "https://github.com/shadcn.png",
      bio: "Senior Full Stack Developer with 8+ years experience",
    },
    duration: "42 hours",
    studentsEnrolled: 12450,
    rating: 4.8,
    totalReviews: 3240,
    languages: ["English", "Hindi"],
    lastUpdated: "December 2024",
    whatYouWillLearn: [
      "Build modern React applications with confidence",
      "Master React Hooks and Context API",
      "State management with Redux and Redux Toolkit",
      "Create responsive UIs with Tailwind CSS",
      "Deploy applications to production",
      "Best practices and code optimization",
    ],
    courseContent: [
      {
        section: "Getting Started with React",
        lectures: 12,
        duration: "2h 30m",
      },
      {
        section: "React Hooks Deep Dive",
        lectures: 15,
        duration: "3h 45m",
      },
      {
        section: "State Management with Redux",
        lectures: 18,
        duration: "4h 20m",
      },
      {
        section: "Advanced React Patterns",
        lectures: 14,
        duration: "3h 15m",
      },
      {
        section: "Testing React Applications",
        lectures: 10,
        duration: "2h 40m",
      },
    ],
    requirements: [
      "Basic HTML, CSS, and JavaScript knowledge",
      "Familiarity with ES6+ features",
      "A computer with internet connection",
    ],
    features: [
      "42 hours of video content",
      "15 coding exercises",
      "Certificate of completion",
      "Lifetime access",
      "Mobile and TV access",
      "Closed captions",
    ],
  });

  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const handleEnroll = () => {
    console.log("Enrolling in course:", course._id);
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  const handleShare = () => {
    console.log("Sharing course");
  };

  if (isError) {
    return <h1>Failed to let lecture detailes</h1>;
  }
  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  const previewLecturePlayer = () => {
    navigate(`preview-lecture`);
  };

  const { purchased } = data;

  return (
    <div className="bg-gradient-to-br mt-16 from-slate-50 via-blue-50 to-indigo-50">
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Button
            variant="ghost"
            className="text-white hover:bg-white/10 mb-6"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Courses
          </Button>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div>
                <Badge className="bg-blue-600 hover:bg-blue-700 mb-4">
                  {data?.course.category}
                </Badge>
                <h1 className="text-4xl font-bold mb-4 leading-tight">
                  {data?.course.courseTitle}
                </h1>
                <p className="text-xl text-blue-100 mb-6 leading-relaxed">
                  {data?.course.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="font-semibold">
                    {data?.course.courseRating}
                  </span>
                  <span className="text-blue-200">
                    ({data?.course.courseReviews} reviews)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-300" />
                  <span>{data?.course.enrolledStudents.length} students</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-300" />
                  <span>{data?.course.courseDuration} total</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-300" />
                  <span>{course?.languages?.join(", ")}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white/10 rounded-xl p-4">
                <Avatar className="w-16 h-16 border-2 border-white/20">
                  <AvatarImage src={course.creator.profileUrl} />
                  <AvatarFallback className="bg-blue-600 text-white text-lg">
                    {data?.course.creator.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-semibold">
                    Instructor: {data?.course.creator.name}
                  </h3>
                  <p className="text-blue-200">
                    {data?.course.creator.bio || "Experienced Proffessor"}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-6 bg-white shadow-2xl border-0 overflow-hidden">
                <div className="relative" onClick={previewLecturePlayer}>
                  <img
                    src={data?.course.courseThumbnail}
                    alt={data?.course.courseTitle}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <Button
                      size="lg"
                      className="bg-white text-black hover:bg-gray-100"
                    >
                      <PlayCircle className="w-6 h-6 mr-2" />
                      Preview Lecture
                    </Button>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-3xl font-bold">
                      <IndianRupee className="w-8 h-8" />
                      <span>{data?.course.coursePrice}</span>
                    </div>
                    <Badge variant="secondary" className="text-sm">
                      {data?.course.courseLevel}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    {purchased ? (
                      <Button className="w-full h-12 text-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                        Continue Course
                      </Button>
                    ) : (
                      <BuyCourseButton courseId={courseId} />
                    )}

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={handleWishlist}
                      >
                        <Heart
                          className={`w-4 h-4 mr-2 ${
                            isWishlisted ? "fill-current text-red-500" : ""
                          }`}
                        />
                        {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={handleShare}
                      >
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <h4 className="font-semibold mb-3">
                      This course includes:
                    </h4>
                    <div className="space-y-2 text-sm">
                      {course.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex gap-1 mb-8 bg-white rounded-xl p-2 shadow-sm">
              {[
                { id: "overview", label: "Overview", icon: BookOpen },
                { id: "curriculum", label: "Curriculum", icon: Video },
                { id: "instructor", label: "Instructor", icon: Award },
                { id: "reviews", label: "Reviews", icon: Star },
              ].map((tab) => (
                <Button
                  key={tab.id}
                  variant={activeTab === tab.id ? "default" : "ghost"}
                  className={`flex-1 h-12 ${
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <tab.icon className="w-4 h-4 mr-2" />
                  {tab.label}
                </Button>
              ))}
            </div>

            <div className="space-y-8">
              {activeTab === "overview" && (
                <div className="space-y-8">
                  <Card className="p-8 shadow-lg border-0 bg-gradient-to-br from-blue-50 to-indigo-50">
                    <WhatYouWillLearnSection />
                  </Card>

                  <Card className="p-8 shadow-lg border-0">
                    <RequirementsSection />
                  </Card>
                </div>
              )}

              {activeTab === "curriculum" && (
                <Card className="p-8 shadow-lg border-0">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <Video className="w-6 h-6 text-purple-600" />
                    Course Content
                  </h2>
                  <div className="space-y-4">
                    {data?.course.sections.map((section, index) => (
                      // <div
                      //   key={index}
                      //   className="border border-gray-200 rounded-xl overflow-hidden"
                      // >
                      //   <div className="bg-gray-50 p-4 flex items-center justify-between">
                      //     <h3 className="font-semibold text-lg">
                      //       {section.sectionTitle}
                      //     </h3>
                      //     <div className="flex items-center gap-4 text-sm text-gray-600">
                      //       <span>{section.lectures.length} lectures</span>
                      //       {/* <span>{section.duration}</span> */}
                      //     </div>
                      //   </div>
                      // </div>
                      <Lecture
                        key={section._id}
                        section={section}
                        courseId={courseId}
                        index={index}
                      />
                    ))}
                  </div>
                </Card>
              )}

              {activeTab === "instructor" && (
                <Card className="p-8 shadow-lg border-0">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <Award className="w-6 h-6 text-green-600" />
                    Your Instructor
                  </h2>
                  <div className="flex items-start gap-6">
                    <Avatar className="w-24 h-24 border-4 border-gray-200">
                      <AvatarImage
                        src={
                          data?.course.creator.profileUrl ||
                          "https://github.com/shadcn.png"
                        }
                      />
                      <AvatarFallback className="bg-blue-600 text-white text-2xl">
                        {data?.course.creator.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-2">
                        {data?.course.creator.name}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {data?.course.creator.bio || "Experienced Proffessor"}
                      </p>
                      <div className="flex gap-6 text-sm">
                        <div className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-yellow-500" />
                          <span>4.9 Instructor Rating</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-blue-500" />
                          <span>50,000+ Students</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              )}

              {activeTab === "reviews" && (
                <Card className="p-8 shadow-lg border-0">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <Star className="w-6 h-6 text-yellow-500" />
                    Student Reviews
                  </h2>
                  <div className="space-y-6">
                    <div className="flex items-center gap-8 p-6 bg-gray-50 rounded-xl">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-yellow-600">
                          {course.rating}
                        </div>
                        <div className="flex items-center gap-1 mt-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-5 h-5 text-yellow-400 fill-current"
                            />
                          ))}
                        </div>
                        <div className="text-sm text-gray-500 mt-1">
                          Course Rating
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">
                          {course.totalReviews.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-500">Reviews</div>
                      </div>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <Card className="p-6 shadow-lg border-0">
              <h3 className="font-bold text-lg mb-4">Course Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Duration</span>
                  <span className="font-semibold">{course.duration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Students Enrolled</span>
                  <span className="font-semibold">
                    {course.studentsEnrolled.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Last Updated</span>
                  <span className="font-semibold">{course.lastUpdated}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Language</span>
                  <span className="font-semibold">
                    {course.languages.join(", ")}
                  </span>
                </div>
              </div>
            </Card>

            <Card className="p-6 shadow-lg border-0 bg-gradient-to-br from-green-50 to-emerald-50">
              <h3 className="font-bold text-lg mb-4 text-green-800">
                30-Day Money-Back Guarantee
              </h3>
              <p className="text-sm text-green-700">
                Full lifetime access with a 30-day money-back guarantee.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;
