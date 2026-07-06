import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { useSelector } from "react-redux";
import store from "@/redux/store";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import axios from "axios";
import { JOB_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { Button } from "../ui/Button";

const companyArray = [];
const PostJob = () => {
  const [input, setInput] = useState({
    title: "",
    description: "",
    requirements: "",
    salary: "",
    location: "",
    jobType: "",
    experience: "",
    position: 0,
    companyId: "",
  });
  const [loading,setLoading]=useState(false);
  const navigate =useNavigate();
  const { companies } = useSelector((store) => store.company);
  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
const selectChangeHandler=(value)=>{
   const selectedCompany=companies.find((company)=>company.name.toLowerCase() === value);
   setInput({...input,companyId:selectedCompany._id})
}
const submitHandler= async (e)=>{
   e.preventDefault();
   try {
     setLoading(true);
     const res=await axios.post(`${JOB_API_END_POINT}/post`,input,{
      headers:{
        "Content-Type":'application/json'
      },
      withCredentials:true
     })
     if(res.data.success){
      toast.success(res.data.message)
      navigate("/admin/jobs");
     }
   } catch (error) {
     toast.error(error.response.data.message);
   }finally{
    setLoading(false);
   }
   
}

  return (
    <div>
      <Navbar />
      <div className="flex items-center justify-center w-full px-4 mt-28">
        <form onSubmit={submitHandler} className="w-full p-4 sm:p-8 max-w-4xl border border-gray-200 shadow-lg  rounded-md overflow-visible relative">
          {/* <div className="grid grid-cols-2 gap-4"> */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
            <div>
              <Label>Title</Label>
              <Input
                type="text"
                name="title"
                value={input.title}
                onChange={changeEventHandler}
                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>description</Label>
              <Input
                type="text"
                name="description"
                value={input.description}
                onChange={changeEventHandler}
                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>requirements</Label>
              <Input
                type="text"
                name="requirements"
                value={input.requirements}
                onChange={changeEventHandler}
                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>salary</Label>
              <Input
                type="text"
                name="salary"
                value={input.salary}
                onChange={changeEventHandler}
                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>location</Label>
              <Input
                type="text"
                name="location"
                value={input.location}
                onChange={changeEventHandler}
                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>job Type</Label>
              <Input
                type="text"
                name="jobType"
                value={input.jobType}
                onChange={changeEventHandler}
                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>Experience level</Label>
              <Input
                type="text"
                name="experience"
                value={input.experience}
                onChange={changeEventHandler}
                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label> No. of Position</Label>
              <Input
                type="number"
                name="position"
                value={input.position}
                onChange={changeEventHandler}
                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
              />
            </div>
            {companies.length > 0 && (
              <div className="relative z-50">
                <Select onValueChange={selectChangeHandler}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a Company" />
                  </SelectTrigger>
                  <SelectContent position="popper" className="z-50 bg-white">
                    <SelectGroup>
                        {
                            companies.map((company)=>{
                                return(
                                    <SelectItem value={company?.name?.toLowerCase()}>{company.name}</SelectItem>
                                )
                            })
                        }

                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
          {/* <button className="w-full mt-8 bg-black text-white rounded-lg p-1">
            Post New Job
          </button> */}
 {
          loading ? (
            <Button className="w-full my-4 bg-purple-400 hover:bg-purple-700 text-white disabled:bg-blue-600">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Plaese wait
            </Button>
          ) : (
            <Button
              type="submit"
              className="w-full my-4 bg-blue-600 hover:bg-blue-700 text-white"
            >
              Post New Job
            </Button>
          )}


          {companies.length === 0 && (
            <p className="text-xs text-red-600 font-bold text-center my-3 ">
              *Please register a comapany first, before posting jobs
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default PostJob;
