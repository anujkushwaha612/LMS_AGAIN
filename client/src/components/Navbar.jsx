import {
  InboxIcon,
  Menu,
  School,
  ShoppingCart,
  TypeOutline,
} from "lucide-react";
import React, { useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@radix-ui/react-dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import DarkMode from "../DarkMode";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useLogoutUserMutation } from "@/features/api/authApi";
import { toast } from "sonner";
import { useGetCartItemsQuery } from "@/features/api/cartApi";

const Navbar = () => {
  const navigate = useNavigate();
  const [logoutUser, { data, isSuccess }] = useLogoutUserMutation();

  const { data: cartItemsData, isLoading, isError } = useGetCartItemsQuery();

  const logoutHandler = async () => {
    // dispatch(userLoggedOut())
    await logoutUser();
  };
  useEffect(() => {
    if (isSuccess) {
      toast.success(data.message || "Logged out successfully");
      navigate("/login");
    }
  }, [isSuccess]);
  const { isAuthenticated, user } = useSelector((appStore) => appStore.auth);
  if (isLoading) {
    return <h1>Loading...</h1>;
  }
  return (
    <div className="h-16 dark:bg-[#0A0A0A] bg-white border-b dark:border-b-gray-800 border-b-gray-200 fixed top-0 right-0 left-0 duration-300 z-10 ">
      {/* Desktop Navbar */}
      <div className="max-w-[80%] mx-auto hidden md:flex justify-between items-center h-full">
        <Link to={"/"}>
          <div className="flex gap-2 items-center">
            <School size={30} />
            <h1 className="hidden md:block text-2xl font-extrabold">
              E-Learning
            </h1>
          </div>
        </Link>
        <div className="flex items-center gap-8">
          {isAuthenticated ? (
            <div className="flex gap-8 items-center">
              <Link to={"/cart"}>
                <div className="relative">
                  <ShoppingCart />
                  <div className="absolute -top-4 -right-4 text-md font-semibold  rounded-full w-6 h-6 text-center bg-red-600">
                    {cartItemsData?.cartItems.length}
                  </div>
                </div>
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger aschild="true">
                  <Avatar>
                    <AvatarImage
                      src={user?.profileUrl || "https://github.com/shadcn.png"}
                    />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Link to={"/my-learning"}>My Learning</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link to={"/profile"}>Edit profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link onClick={logoutHandler}>Logout</Link>
                  </DropdownMenuItem>
                  {user.role === "instructor" && (
                    <>
                      <DropdownMenuSeparator />
                      <Link to={"/admin"}>
                        <DropdownMenuItem>Dashboard</DropdownMenuItem>
                      </Link>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <div className="flex gap-2 items-center">
              <Link to={"/login"}>
                <Button variant={TypeOutline}>Login</Button>
                <Button>Signup</Button>
              </Link>
            </div>
          )}
          <DarkMode />
        </div>
      </div>
      {/* Mobile Navbar */}
      <div className="md:hidden flex items-center justify-between h-full px-4">
        <div className="flex gap-2 items-center">
          <School size={30} />
          <h1 className="text-2xl font-extrabold">E-Learning</h1>
        </div>
        <MobileNavbar />
      </div>
    </div>
  );
};
export default Navbar;

const MobileNavbar = () => {
  const role = "instructor";
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          size="icon"
          className="rounded-full bg-gray-200"
          variant="outline"
        >
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader className="flex flex-row justify-between mt-4">
          <SheetTitle>E-Learning</SheetTitle>
          <DarkMode />
        </SheetHeader>
        <div className="flex flex-col space-y-4 ml-4">
          <p>My Learning</p>
          <p>Edit profile</p>
          <p>Logout</p>
        </div>
        {role === "instructor" && (
          <SheetClose className="w-[60%] mx-auto  " asChild>
            <Button>Dashboard</Button>
          </SheetClose>
        )}
      </SheetContent>
    </Sheet>
  );
};
