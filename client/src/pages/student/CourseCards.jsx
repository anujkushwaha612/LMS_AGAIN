import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { IndianRupee, ShoppingCart, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  useAddToCartMutation,
  useGetCartItemsQuery,
  useRemoveFomCartMutation,
} from "@/features/api/cartApi";
import { useEffect } from "react";
import { toast } from "sonner";
import { useSelector } from "react-redux";

const CourseCards = ({ course }) => {
  const naviagte = useNavigate();

  const [addToCart, { data, isSuccess, error }] = useAddToCartMutation();
  const { data: cartData, isLoading, isError } = useGetCartItemsQuery();
  const { isAuthenticated } = useSelector((appStore) => appStore.auth);

  const [
    removeFomCart,
    { data: removeData, isSuccess: removeIsSuccess, error: removeError },
  ] = useRemoveFomCartMutation();

  const handleCart = async () => {
    await addToCart(course._id);
  };

  const handleRemoveFromCart = async () => {
    await removeFomCart(course._id);
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message || "Added to cart");
    }
    if (error) {
      toast.error(data?.error.message || "Failed to add to cart");
    }
  }, [isSuccess, error]);

  useEffect(() => {
    if (removeIsSuccess) {
      toast.success(removeData?.message || "Added to cart");
    }
    if (removeError) {
      toast.removeError(removeData?.error.message || "Failed to add to cart");
    }
  }, [removeIsSuccess, error]);

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  const cartItems = cartData?.cartItems;
  const isInCart = cartItems?.some((item) => item.course._id === course._id);

  return (
    <Card className="hover:scale-105 transition-all duration-300 px-3 gap-4 w-[100%]">
      <div onClick={() => naviagte(`/course-detail/${course._id}`)}>
        <img
          src={
            course.courseThumbnail ||
            "https://img-c.udemycdn.com/course/750x422/3873464_403c_3.jpg"
          }
          alt=""
          className="w-full h-40 object-cover rounded-t-lg"
        />
      </div>
      <div>
        <p className="text-xl font-bold hover:underline truncate ">
          {course.courseTitle}
        </p>
      </div>
      <div className="flex justify-between ">
        <div className="flex gap-2 items-center">
          <Avatar className="size-8">
            <AvatarImage
              src={course.creator.profileUrl || "https://github.com/shadcn.png"}
            />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <h1 className="font-bold ">{course.creator.name}</h1>
        </div>
        <Badge className="px-3 py-1 text-xs rounded-full">
          {course.courseLevel}
        </Badge>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <IndianRupee className="size-5" />
          <span className="font-bold pb-0.5 text-xl">{course.coursePrice}</span>
        </div>
        {!isAuthenticated ? (
          <Button
            onClick={() => naviagte("/login")}
            className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg transition-colors duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            Login to Add
          </Button>
        ) : isInCart ? (
          <Button
            onClick={handleRemoveFromCart}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            Remove from cart <Trash2 className="w-4 h-4" />
          </Button>
        ) : (
          <Button
            onClick={handleCart}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </Button>
        )}
      </div>
    </Card>
  );
};
export default CourseCards;
