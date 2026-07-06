import React, { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/Button";
import { useParams } from "react-router-dom";
import axios from "axios";
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from "@/utils/constant";
import { setSingleJob } from "@/redux/jobSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";


const JobDescription = () => { 
  const {singleJob}=useSelector(store=>store.job);
  const {user}=useSelector(store=>store.auth);
  const isIntiallyApplied =singleJob?.application?.some(application=>application.applicant == user?._id) || false;
  const [isApplied,setIsApplied]=useState(isIntiallyApplied);
  const params=useParams();
  const jobId=params.id;
  const dispatch=useDispatch();
  

  const applyJobHandler= async()=>{
   try {
        const res=await axios.get(`${APPLICATION_API_END_POINT}/apply/${jobId}`,{withCredentials:true});
        console.log(res.data)
        if(res.data.success){
          setIsApplied(true);
          const updatedSingleJob={...singleJob,application:[...singleJob.application,{applicant:user?._id}]}
          dispatch(setSingleJob(updatedSingleJob));
          toast.success(res.data.message);
        }
   } catch (error) {
     console.log(error)
     toast.error(error.response.data.message);
   }
  }



  useEffect(()=>{
    const fetchAllJobs= async ()=>{
        try {
          console.log(jobId);
            const res=await axios.get(`${JOB_API_END_POINT}/get/${jobId}`,{withCredentials:true});
            console.log(res.data);
            if(res.data.success){
              dispatch(setSingleJob(res.data.job))
              setIsApplied(res.data.job.application.some(application=>application.applicant === user?._id));
            }
        } catch (error) {
            console.log(error)
        }
    }
    fetchAllJobs();
  },[jobId,dispatch,user?._id])
console.log(singleJob);
  return (
    <div className="max-w-7xl mx-4 sm:mx-8 md:mx-16 lg:mx-24 my-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-bold text-xl sm:text-2xl">{singleJob?.title}</h1>
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <Badge className="text-blue-700 font-bold" variant="ghost">
              {" "}
              {singleJob?.position} Position
            </Badge>
            <Badge className="text-[#F83002] font-bold" variant="ghost">
             {singleJob?.jobType}
            </Badge>
            <Badge className="text-[#7209b7] font-bold" variant="ghost">
              {singleJob?.salary} LPA
            </Badge>
          </div>
        </div>

        <Button
          onClick={isApplied ? null :applyJobHandler}
          disabled={isApplied}
          className={`rounded-md ${isApplied ? "text-white bg-black cursor-not-allowed" : "bg-black hover:bg-blue-600 text-white"}`}
        >
          {isApplied ? "Already Applied" : "Apply Now"}
        </Button>
      </div>
      <h1 className="border-b-2 border-b-gray-300 font-medium py-4">{singleJob?.description}</h1> 
      <div className="my-3">
        <h1 className="font-bold my-1">Role : <span className="font-normal pl-2 text-gray-800">{singleJob?.title}</span></h1>
        <h1 className="font-bold my-1">Location :<span className="pl-2 font-normal text-gray-800">{singleJob?.location}</span></h1>
        <h1 className="font-bold my-1">Description : <span className="pl-2 font-normal text-gray-800">{singleJob?.description}</span></h1>
        <h1 className="font-bold my-1">Experience : <span className="pl-2 font-normal text-gray-800">{singleJob?.experienceLevel} yrs</span></h1>
        <h1 className="font-bold my-1">Salary:<span className="pl-2 font-normal text-gray-800"> {singleJob?.salary}LPA</span></h1>
         <h1 className="font-bold my-1">Total Applicant :<span className="pl-2 font-normal text-gray-800">{singleJob?.application?.length}</span></h1>
          <h1 className="font-bold my-1">Posted Date :<span className="pl-2 font-normal text-gray-800">{singleJob?.createdAt?.split("T")[0]}</span></h1>
      </div>
    </div>
  );
};

export default JobDescription;
