import React, { useState } from "react";
import Navbar from "./shared/Navbar";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/Button";
import { Badge, Contact, Mail, Pen } from "lucide-react";
import { Label } from "./ui/label";
import AppliedJobTable from "./AppliedJobTable";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useSelector } from "react-redux";
import store from "@/redux/store";
import useGetAppliedJobs from "@/hooks/useGetAppliedJobs";


const isResume=true;
const Profile = () => {
  useGetAppliedJobs();
  const [open,setOpen]=useState(false);
  const {user}=useSelector(store=>store.auth);
  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-4 sm:mx-auto bg-white border border-gray-200 rounded-2xl my-12 sm:my-16 md:my-20 p-4 sm:p-6 md:p-8">
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20 sm:h-24 sm:w-24">
              <AvatarImage
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU3vZTeM0sFcdjyDWigbDJUjD0jZraWmUfhQ&s"
                alt="profile"
              ></AvatarImage>
            </Avatar>
            <div>
              <h1 className="font-medium text-xl">{user?.fullname}</h1>
              <p>
               {user?.profile?.bio}
              </p>
            </div>
          </div>
          <Button onClick={()=>setOpen(true)} className="text-right" variant="outline">
            <Pen />
          </Button>
        </div>
        <div className="my-5">
          <div className="flex items-center gap-3">
            <Mail />
            <span>{user?.email}</span>
          </div>
          <div className="flex items-center gap-3 my-2">
            <Contact />
            <span>{user?.phoneNumber}</span>
          </div>
        </div>
        <div className="my-5">
           <h1>Skills :-</h1>
           <div className="flex flex-wrap items-center gap-3">
              
                {
                    
                     user?.Profile?.skills?.skills.length !== 0 ? user?.profile?.skills.map((item,index)=><span className="px-4  bg-black text-white rounded-2xl" key={index}>{item}</span>):<span>NA</span>
                }
           </div>
        </div>
        <div className="grid items-center gap-1.5 w-full max-w-sm">
          <Label className="text-md font-bold">Resume</Label>
               {
                isResume ? <a target="_blank" href={user?.profile?.resume} className="text-blue-500 w-full hover:underline cursor-pointer">{user?.profile?.resumeOriginalName}</a> : <span>NA</span>
               }
        </div>
      </div>
      <div className="max-w-4xl mx-4 sm:mx-auto bg-white rounded-2xl -my-14 px-4 sm:px-0">
          <h1 className="font-bold text-lg my-5">Applied Jobs</h1>
            <AppliedJobTable/>
        </div>
        <UpdateProfileDialog open={open} setOpen={setOpen}/>
    </div>
  );
};

export default Profile;
