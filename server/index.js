import express from "express";
import ConnectDB from "./mongodb/db.js";
import dotenv from "dotenv";
import userRoutes from "./routes/user.route.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import courseRoute from "./routes/course.route.js";
import mediaRoute from "./routes/media.route.js";
import userCourseRoutes from "./routes/userCourse.route.js";
import commentRoutes from "./routes/comment.route.js";
import cartRoutes from "./routes/cart.route.js";
import purchaseRoute from "./routes/purchaseCourse.route.js";
import courseProgressRoute from "./routes/courseProgress.route.js";

dotenv.config();

ConnectDB();

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use("/auth/user", userRoutes);
app.use("/admin/course", courseRoute);
app.use("/user/media", mediaRoute);
app.use("/user/course", userCourseRoutes);
app.use("/user/comment/lecture", commentRoutes);
app.use("/user/cart", cartRoutes);
app.use("/user/purchase", purchaseRoute);
app.use("/user/progress", courseProgressRoute);

app.get("/", (req, res) => {
  res.send("Welcome to the server");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
