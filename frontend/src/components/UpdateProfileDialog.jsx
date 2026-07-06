import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/Button";
import { Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";

const UpdateProfileDialog = ({ open, setOpen }) => {
  const [loading, setLoading] = useState(false);
  const { user } = useSelector((store) => store.auth);
  // console.log(user);
  useEffect(() => {
  console.log(user);
}, [user]);
  const [input, setInput] = useState({
    fullname: user?.fullname,
    email: user?.email,
    phoneNumber: user?.phoneNumber,
    bio: user?.profile?.bio,
    skills: user?.profile?.skills || [],
    file: user?.profile?.resume,
  });
  const dispatch=useDispatch();
  const ChangeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
 const fileChangeHandler=(e)=>{
  const file=e.target.files?.[0];
  setInput({...input,file})
 }


const submitHandler=async (e)=>{
   e.preventDefault();
    console.log("formData:", input);
   const formData=new FormData();
   formData.append("fullname",input.fullname)
   formData.append("email",input.email)
   formData.append("phoneNumber",input.phoneNumber)
   formData.append("bio",input.bio)
   formData.append("skills",input.skills)
   if(input.file){
    formData.append("file",input.file)
   }
  try {
    setLoading(true)
    const res=await axios.post(`${USER_API_END_POINT}/profile/update`,formData,{
      headers:{
        'Content-Type':'multipart/form-data'
      },
      withCredentials:true
    });
    console.log(res);
     if(res.data.success){
      dispatch(setUser(res.data.user));
      toast.success(res.data.message);
      setOpen(false);

     }
  } catch (error) {
    // console.log(error)
    console.log("ERROR:", error?.response || error);
    toast.error(error.response.data.message)
  }
  finally{
    setLoading(false)
  }
   
  //  console.log(input)
}


  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="bg-gray-100 sm:max-w-[425px]"
          onInteractOutside={() => setOpen(false)}
        >
          <DialogHeader>
            <DialogTitle>Update Profile</DialogTitle>
            <DialogDescription>
              Update your profile details here.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={submitHandler}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name :
                </Label>
                <Input
                  onChange={ChangeEventHandler}
                  id="name"
                  type="text"
                  name="fullname"
                  value={input?.fullname || ""}
                  className="col-span-3 border border-black rounded-md"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">
                  Email :
                </Label>
                <Input
                  onChange={ChangeEventHandler}
                  id="email"
                  type="email"
                  name="email"
                  value={input?.email || ""}
                  className="col-span-3 border border-black rounded-md"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="number" className="text-right">
                  Phone No. :
                </Label>
                <Input
                  onChange={ChangeEventHandler}
                  id="number"
                  name="phoneNumber"
                  value={input?.phoneNumber || ""}
                  className="col-span-3 border border-black rounded-md"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="bio" className="text-right">
                  Bio :
                </Label>
                <Input
                  onChange={ChangeEventHandler}
                  id="bio"
                  type="text"
                  name="bio"
                  value={input?.bio || ""}
                  className="col-span-3 border border-black rounded-md"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="skills" className="text-right">
                  skills :
                </Label>
                <Input
                  onChange={ChangeEventHandler}
                  id="skills"
                  name="skills"
                  value={input.profile?.skills}
                  className="col-span-3 border border-black rounded-md"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="file" className="text-right">
                  Resume :
                </Label>
                <Input
                  id="file"
                  name="file"
                  type="file"
                  accept="application/pdf"
                  onChange={fileChangeHandler}
                  className="col-span-3 border border-black rounded-md"
                />
              </div>
            </div>
            {loading ? (
              <Button className="w-full my-4 bg-purple-400 hover:bg-purple-700 text-white disabled:bg-blue-600">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Plaese wait
              </Button>
            ) : (
              <Button
                type="submit"
                className="w-full my-4 bg-blue-600 hover:bg-blue-700 text-white"
              >
                Update
              </Button>
            )}
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UpdateProfileDialog;
