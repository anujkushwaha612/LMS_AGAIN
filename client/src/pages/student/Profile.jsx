import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";

import React, { useEffect, useState } from "react";
import CourseCards from "./CourseCards";
import {
  useLoadUserQuery,
  useUpdateUserProfileMutation,
} from "@/features/api/authApi";
import { toast } from "sonner";

function Profile() {
  const [name, setName] = useState("");
  const [profilePhoto, setProfilePhoto] = useState("");
  const { data, isLoading , refetch } = useLoadUserQuery();

  const [
    updateUserProfile,
    {
      data: updateUserData,
      isLoading: updateUserIsLoading,
      error,
      isError,
      isSuccess,
    },
  ] = useUpdateUserProfileMutation();
  const onChangeHandler = (e) => {
    const file = e.target.files?.[0];
    if (file) setProfilePhoto(file);
  };

  useEffect(() => {
    if (isSuccess) {
      refetch();
      toast.success(updateUserData?.message || "Profile updated successfully");
    }
    if (isError) {
      toast.error(error?.data?.message || "Failed to update profile");
    }
  }, [error, updateUserData, isSuccess, isError]);

  if (isLoading) {
    return <h1>Profile Loading....</h1>;
  }
  const { user } = data;

  const updateUserHandler = async () => {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("profilePhoto", profilePhoto);
    await updateUserProfile(formData);
  };

  return (
    <div className="my-24 max-w-[80%] mx-auto ">
      <div className="text-3xl font-bold text-center">Profile</div>
      <div className="flex flex-col md:flex-row mt-4">
        <div className="">
          <Avatar className="size-24 md:size-32">
            <AvatarImage
              src={user.profileUrl || "https://github.com/shadcn.png"}
            />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </div>
        <div>
          <div className="mb-2">
            <h2 className="font-semibold text-xl text-gray-900 ml-4">
              Name : <span className="text-gray-700">{user.name}</span>
            </h2>
          </div>
          <div className="mb-2">
            <h2 className="font-semibold text-xl text-gray-900 ml-4">
              Email : <span className="text-gray-700">{user.email}</span>
            </h2>
          </div>
          <div className="mb-2">
            <h2 className="font-semibold text-xl text-gray-900 ml-4">
              Role :{" "}
              <span className="text-gray-700">
                {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
              </span>
            </h2>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm" className=" ml-4 mt-2">
                Edit Profile
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Profile</DialogTitle>
                <DialogDescription>
                  Make changes to your profile here. Click save when you're
                  done.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label>Name</Label>
                  <Input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name"
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label>Profile Photo</Label>
                  <Input
                    onChange={onChangeHandler}
                    type="file"
                    accept="image/*"
                    className="col-span-3"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  disabled={updateUserIsLoading}
                  onClick={() => updateUserHandler()}
                >
                  {updateUserIsLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please
                      wait
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <div className="mt-8">
        <h1 className="text-xl font-bold">Courses you're enrolled in</h1>
        <div className="mt-6">
          {user.enrolledCourses.length == 0 ? (
            <p className="text-lg">You are not enrolled in any course</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {enrolledCourses.map((course, _) => (
                <CourseCards key={course._id} course={course} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
