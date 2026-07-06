import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Edit2, Eye, MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import store from "@/redux/store";
import { useNavigate } from "react-router-dom";



const AdminJobsTable = () => {
  // const { companies,searchCompanyByText} = useSelector((store) => store.company);
  const {allAdminJobs,searchJobByText}=useSelector(store=>store.job);
  const [filterJobs,setFilterJobs]= useState(allAdminJobs);
  const navigate=useNavigate();

  useEffect(() => {
  if(searchJobByText){
    const filterJobs = allAdminJobs.filter((job) =>
  job?.title?.name
    ?.toLowerCase()
    .includes(searchJobByText.toLowerCase()) || job?.title.toLowerCase().includes(searchJobByText.toLowerCase())
);

    setFilterJobs(filterJobs);
  } else {
    setFilterJobs(allAdminJobs);
  }
}, [allAdminJobs, searchJobByText]);
  return (
    <div>
      <Table className="border-separate border-spacing-y-2">
        <TableCaption>A list of your recent Posted Jobs</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Company Name</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Date</TableHead> 
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {
          filterJobs?.map((job) => (
            <TableRow key={job._id}>
              <TableCell>{job?.company?.name}</TableCell>
              <TableCell>{job?.title}</TableCell>
              <TableCell>{job?.createdAt.split("T")[0]}</TableCell>
              <TableCell className="text-right cursor-pointer">
                <Popover>
                  <PopoverTrigger>
                    <MoreHorizontal />
                  </PopoverTrigger>
                  <PopoverContent className="w-15  bg-white" side="bottom" align="end"   sideOffset={8}>
                    <div onClick={() => navigate(`/admin/companies/${job._id}`)} className="flex items-center gap-2 w-fit cursor-pointer">
                      <Edit2 className="w-4" />
                      <span>Edit</span>
                    </div>
                    <div onClick={()=>navigate(`/admin/jobs/${job._id}/applicants`)} className="flex items-center w-fit gap-2 cursor-pointer mt-2 ">
                      <Eye className="w-4"/>
                      <span>Applicants</span>
                    </div>
                  </PopoverContent>
                </Popover>
              </TableCell>
            </TableRow>
            
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default AdminJobsTable;


// import React from "react";
// import {
//   Table,
//   TableBody,
//   TableCaption,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "../ui/table";

// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "../ui/popover";

// import { Edit2, MoreHorizontal } from "lucide-react";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";

// const AdminJobsTable = () => {

//   const { allAdminJobs } = useSelector((store) => store.job);

//   const navigate = useNavigate();

//   return (
//     <div>
//       <Table className="border-separate border-spacing-y-2">
//         <TableCaption>
//           A list of your recent Posted Jobs
//         </TableCaption>

//         <TableHeader>
//           <TableRow>
//             <TableHead>Company Name</TableHead>
//             <TableHead>Role</TableHead>
//             <TableHead>Date</TableHead>
//             <TableHead className="text-right">
//               Action
//             </TableHead>
//           </TableRow>
//         </TableHeader>

//         <TableBody>
//           {allAdminJobs?.length <= 0 ? (
//             <TableRow>
//               <TableCell colSpan={4} className="text-center">
//                 No Jobs Found
//               </TableCell>
//             </TableRow>
//           ) : (
//             allAdminJobs?.map((job) => (
//               <TableRow key={job._id}>
//                 <TableCell>
//                   {job?.company?.name}
//                 </TableCell>

//                 <TableCell>
//                   {job?.title}
//                 </TableCell>

//                 <TableCell>
//                   {job?.createdAt.split("T")[0]}
//                 </TableCell>

//                 <TableCell className="text-right cursor-pointer">
//                   <Popover>
//                     <PopoverTrigger>
//                       <MoreHorizontal />
//                     </PopoverTrigger>

//                     <PopoverContent className="w-20 p-2">
//                       <div
//                         onClick={() =>
//                           navigate(`/admin/jobs/${job._id}`)
//                         }
//                         className="flex items-center gap-2 cursor-pointer"
//                       >
//                         <Edit2 className="w-4" />
//                         <span>Edit</span>
//                       </div>
//                     </PopoverContent>
//                   </Popover>
//                 </TableCell>
//               </TableRow>
//             ))
//           )}
//         </TableBody>
//       </Table>
//     </div>
//   );
// };

// export default AdminJobsTable;