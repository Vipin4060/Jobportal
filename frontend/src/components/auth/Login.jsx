import React, { useState } from "react";
import axios from "axios";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup } from "../ui/radio-group";
import { Button } from "../ui/Button";
import { Link, useNavigate } from "react-router-dom";
import { USER_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "@/redux/authSlice";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const Login = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "",
  });
  const { Loading } = useSelector((store) => store.auth);
  const Navigate = useNavigate();
  const dispatch = useDispatch();
  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_END_POINT}/login`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(res.data.user));
        Navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Login failed");
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div>
      <Navbar />
      <div className="flex items-center justify-center max-w-5xl mx-auto mt-20 px-4 md:px-0">
        <motion.form
          onSubmit={submitHandler}
          className="w-full max-w-md rounded-md p-4 my-10 border border-gray-300"
          initial={{ opacity: 0, y: 60, rotateX: -15 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.6,
            type: "spring",
            stiffness: 120,
          }}
        >
          <h1 className="font-bold text-lg mb-5 text-center">Login</h1>

          <div className="my-2">
            <Label className="mb-2 block">Email</Label>
            <Input
              type="email"
              value={input.email}
              name="email"
              onChange={changeEventHandler}
              placeholder="Vipin@gmail.com"
              className="border border-black focus:border-black focus:ring-0"
            />
          </div>
          <div className="my-2">
            <Label className="mb-2 block">Password</Label>
            <Input
              type="text"
              value={input.password}
              name="password"
              onChange={changeEventHandler}
              placeholder="vk@12345"
              className="border border-black focus:border-black focus:ring-0"
            />
          </div>

          <div className="flex items-center justify-between">
            <RadioGroup className="flex items-center gap-6 sm:gap-10 my-5">
              <div className="flex items-center space-x-2">
                {/* <RadioGroupItem value="default" id="r1" className='border-2 data-[state=checked]:bg-black' /> */}
                <Input
                  type="radio"
                  name="role"
                  value="student"
                  checked={input.role === "student"}
                  onChange={changeEventHandler}
                  className="cursor-pointer"
                />
                <Label htmlFor="r1">Student </Label>
              </div>
              <div className="flex items-center space-x-2">
                {/* <RadioGroupItem value="comfortable" id="r2" className='border-2 data-[state=checked]:bg-black' /> */}
                <Input
                  type="radio"
                  name="role"
                  value="recruiter"
                  checked={input.role === "recruiter"}
                  onChange={changeEventHandler}
                  className="cursor-pointer"
                />
                <Label htmlFor="r2">Recruiter</Label>
              </div>
            </RadioGroup>
          </div>
          {Loading ? (
            <Button className="w-full my-4 bg-purple-400 hover:bg-purple-700 text-white disabled:bg-blue-600">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Plaese wait
            </Button>
          ) : (
            <Button
              type="submit"
              className="w-full my-4 bg-blue-600 hover:bg-blue-700 text-white"
            >
              Login
            </Button>
          )}

          <span className="text-sm">
            Don't have account?{" "}
            <Link
              to="/singup"
              className="text-blue-600 hover:underline cursor-pointer"
            >
              singup
            </Link>
          </span>
        </motion.form>
      </div>
    </div>
  );
};

export default Login;
