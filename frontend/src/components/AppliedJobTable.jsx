import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "lucide-react";
import { useSelector } from "react-redux";
import store from "@/redux/store";

const AppliedJobTable = () => {
  const { allAppliedJobs } = useSelector((store) => store.job);
  return (
    <div>
      <Table>
        <TableCaption>A list of Your Applied Jobs</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Job Role</TableHead>
            <TableHead>Company</TableHead>
            <TableHead className="text-right">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {allAppliedJobs.length <= 0 ? (
            <span>You haven't applied any job yet.</span>
          ) : (
            allAppliedJobs.map((appliedJob) => (
              <TableRow key={appliedJob._id}>
                <TableCell>{appliedJob.createdAt?.split("T")[0]}</TableCell>
                <TableCell>{appliedJob.job?.title}</TableCell>
                <TableCell>{appliedJob.job?.company.name}</TableCell>
                {/* <TableCell className="text-right"><span className={`${appliedJob.status === "Accepted" ? "bg-green-500" : appliedJob.status === "Rejected" ? "bg-red-500" : "bg-gray-500"} text-white px-4 py-2 rounded-2xl`}>{appliedJob.status.toUpperCase()}</span></TableCell> */}
                <TableCell className="text-right">
                  <span
                    className={`${
                      appliedJob.status === "accepted"
                        ? "bg-green-500"
                        : appliedJob.status === "rejected"
                          ? "bg-red-500"
                          : "bg-gray-500"
                    } text-white px-4 py-2 rounded-2xl`}
                  >
                    {appliedJob.status.toUpperCase()}
                  </span>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AppliedJobTable;
