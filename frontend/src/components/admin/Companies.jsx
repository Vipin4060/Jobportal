import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Button } from "../ui/Button";
import { Input } from "../ui/input";
import CompaniesTable from "./CompaniesTable";
import { useNavigate } from "react-router-dom";
import useGetAllCompanies from "@/hooks/useGetAllCompanies";
import { useDispatch } from "react-redux";
import { setsearchCompanyByText } from "@/redux/companySlice";

const Companies = () => {
  useGetAllCompanies();
  const naviagte = useNavigate();
  const [input,setInput]=useState("");
  const dispatch=useDispatch();
  
  useEffect(()=>{
    dispatch(setsearchCompanyByText(input));
  },[input])
  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-4 sm:mx-8 md:mx-20 mt-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 my-5">
          <Input onChange={(e)=>setInput(e.target.value)} className="w-full sm:w-fit my-2 border rounded-md px-4 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200" placeholder="Filter by name"/>
          <Button
            onClick={() => naviagte("/admin/companies/create")}
            className="text-white bg-black relative z-0"
          >
            New Companies
          </Button>
        </div>
        <CompaniesTable />
      </div>
    </div>
  );
};

export default Companies;
