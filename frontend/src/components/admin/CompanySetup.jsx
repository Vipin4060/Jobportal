import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Form, useNavigate, useParams } from "react-router-dom";
import { Button } from "../ui/Button";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import axios from "axios";
import { COMPANY_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import store from "@/redux/store";
import useGetCompanyById from "@/hooks/useGetCompanyById";
import { useDispatch } from "react-redux";

const CompanySetup = () => {
  const params = useParams();
  useGetCompanyById(params.id);
  const dispatch = useDispatch();
  const [input, setInput] = useState({
    name: "",
    description: "",
    website: "",
    location: "",
    file: null
  });
  console.log(input);
  const {singleCompany}=useSelector(store=>store.company)
  console.log(singleCompany);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const changeFileHandler = (e) => {
    const file = e.target.files?.[0];
    setInput({ ...input, file });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", input.name);
    formData.append("description", input.description);
    formData.append("website", input.website);
    formData.append("location", input.location);

    if (input.file) {
      formData.append("file", input.file);
    }
    try {
      setLoading(true);
      const res = await axios.put(
        `${COMPANY_API_END_POINT}/update/${params.id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        },
      );
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/admin/companies");
      }

    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(()=>{
    if(singleCompany){
    setInput({
    name: singleCompany.name || "",
    description:singleCompany.description || "",
    website:singleCompany.website || "",
    location:singleCompany.location || "",
    // file: singleCompany.file || null
    file: null
    })
    }
  },[singleCompany]);


  return (
    <div>
      <Navbar />
      <div className="max-w-xl mx-auto px-4 md:px-0 my-10 mt-20">
        <form onSubmit={submitHandler}>
          <div className="flex items-center gap-5 p-4 sm:p-8">
            <button
              type="button"
              onClick={()=>navigate("/admin/companies")}
              variant="outline"
              className="flex items-center gap-2 text-gray-700 font-semibold"
            >
              <ArrowLeft />
              <span>Back</span>
            </button>
            <h1 className="font-bold text-xl">Company Setup</h1>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Label>Company Name</Label>
            <Input
              className="my-2 w-full border border-gray-400 rounded-md px-4 py-2 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              type="text"
              placeholder="Enter your company name"
              name="name"
              value={input.name}
              
              onChange={changeEventHandler}
            />

            <Label>Description</Label>
            <Input
              className="my-2 w-full border border-gray-400 rounded-md px-4 py-2 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              type="text"
              placeholder="Enter your company description"
              name="description"
              // value={input.description}
              value={input.description || ""}
              onChange={changeEventHandler}
            />
            <Label>Website</Label>
            <Input
              className="my-2 w-full border border-gray-400 rounded-md px-4 py-2 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              type="text"
              placeholder="Enter your company website"
              name="website"
              // value={input.website}
              value={input.website || ""}
              onChange={changeEventHandler}
            />
            <Label>Location</Label>
            <Input
              className="my-2 w-full border border-gray-400 rounded-md px-4 py-2 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              type="text"
              placeholder="Enter your company location"
              name="location"
              // value={input.location}
              value={input.location || ""}
              onChange={changeEventHandler}
            />
            <div>
              <Input
                className="my-2 w-full border border-gray-400 rounded-md px-4 py-2 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                type="file"
                placeholder=" Upload ypur company Logo"
                name="location"
                onChange={changeFileHandler}
              />
            </div>
          </div>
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
              Update
            </Button>
          )}
        </form>
      </div>
    </div>
  );
};

export default CompanySetup;
