import { useGetCartItemsQuery } from "@/features/api/cartApi";
import React from "react";
import CourseCards from "./CourseCards";

const AddToCart = () => {
  const { data, isLoading, isError } = useGetCartItemsQuery();

  if (isLoading) {
    return <h1>Loading...</h1>;
  }
  if (isError) {
    return <h1>Failed to load cart items</h1>;
  }

  const cartItems = data?.cartItems;

  return (
    <div className="mt-16 w-[90%] mx-auto flex flex-col md:flex-row gap-6">
      {/* Left side: Cart Items */}
      <div className="w-full md:w-[75%]">
        <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cartItems?.length > 0 ? (
            cartItems.map((item, index) => (
              <CourseCards key={index} course={item.course} />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-600">
              No courses found.
            </p>
          )}
        </div>
      </div>

      {/* Right side: Cart Summary */}
      <div className="w-full md:w-[25%] h-fit sticky top-24 bg-white border rounded-xl shadow p-6">
        <h2 className="text-xl font-bold mb-4">Cart Summary</h2>
        <div className="text-gray-700 text-lg mb-4">
          Total Items: {cartItems?.length}
        </div>
        <button className="w-full bg-blue-600 text-white rounded-lg py-3 font-semibold hover:bg-blue-700 transition">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default AddToCart;
