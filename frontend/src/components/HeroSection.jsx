import { setSearchedQuery } from "@/redux/jobSlice";
import { Search } from "lucide-react";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const searchJobHandler = () => {
    dispatch(setSearchedQuery(query));
    navigate("/browser");
  };
  return (
    <div className="text-center px-4 sm:px-0">
      <div className="flex flex-col gap-3 my-12 sm:my-16 md:my-20">
        <span className=" mx-auto px-4 py-2 rounded-full bg-gray-100 text-[#F83002] font-medium text-sm sm:text-base">
          No. 1 Job Hunt Website
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
          Sreach , Apply & <br /> Get Your{" "}
          <span className="text-[#6A38C2]">dream Jobs</span>
        </h1>
        <p className="text-sm sm:text-base">
          Find top opportunities, connect with companies, and grow your career
          faster.
        </p>
        <div className="flex w-full sm:w-[80%] md:w-[40%] shadow-lg border border-gray-200 pl-3 rounded-full items-center gap-4 mx-auto">
          <input
            onChange={(e) => setQuery(e.target.value)}
            type="text"
            placeholder="Find your dream jobs"
            className="outline-none border-none w-full"
          />
          <button
            onClick={searchJobHandler}
            className="rounded-r-full bg-[#6A38C2] text-white p-2"
          >
            <Search className="h-5 w-7" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
