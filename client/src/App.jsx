import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./pages/Login";
import HeroSection from "./pages/student/HeroSection";
import MainLayout from "./layout/MainLAyout";
import Courses from "./pages/student/Courses";
import MyLearning from "./pages/student/MyLearning";
import Profile from "./pages/student/Profile";
import DashboardSidebar from "./pages/admin/Sidebar";
import Dashboard from "./pages/admin/Dashboard";
import CourseTable from "./pages/admin/course/CourseTable";
import AddCourse from "./pages/admin/course/AddCourse";
import EditCourse from "./pages/admin/course/EditCourse";
import EditLecture from "./pages/admin/lecture/EditLecture";
import CreateSection from "./pages/admin/lecture/CreateSection";
import AddLecture from "./pages/admin/lecture/AddLecture";
import CourseDetailPage from "./pages/student/CourseDetailPage";
import VideoPlayer from "./pages/student/videoPlayer/VideoPlayer";
import PreviewLecture from "./pages/student/PreviewLecture";
import LectureViewPage from "./pages/student/LectureViewPage";
import AddToCart from "./pages/student/AddToCart";
import CourseProgress from "./pages/student/courseProgress";

const appRoter = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: (
          <>
            <HeroSection />
            <Courses />
          </>
        ),
      },
      {
        path: "/cart",
        element: <AddToCart />,
      },
      {
        path: "/video-player",
        element: <VideoPlayer />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/my-learning",
        element: <MyLearning />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },
      {
        path: "/course-detail/:courseId",
        element: <CourseDetailPage />,
      },
      {
        path: "/course-progress/:courseId",
        element: <CourseProgress />,
      },
      {
        path: "/course-detail/:courseId/preview-lecture",
        element: <PreviewLecture />,
      },
      {
        path: "/course-detail/:courseId/:sectionId/:lectureId",
        element: <LectureViewPage />,
      },
      // admin routes
      {
        path: "admin",
        element: <DashboardSidebar />,
        children: [
          {
            path: "dashboard",
            element: <Dashboard />,
          },
          {
            path: "course",
            element: <CourseTable />,
          },
          {
            path: "course/create",
            element: <AddCourse />,
          },
          {
            path: "course/:courseId",
            element: <EditCourse />,
          },
          {
            path: "course/:courseId/section",
            element: <CreateSection />,
          },
          {
            path: "course/:courseId/section/:sectionId/add-lecture",
            element: <AddLecture />,
          },
          {
            path: "course/:courseId/section/:sectionId/:lectureId/edit",
            element: <EditLecture />,
          },
        ],
      },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={appRoter} />
    </>
  );
}

export default App;
