import React, { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "@/components/ui/Button";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { LogOut, Menu, User2, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice";

const Navbar = () => {
  // const user = true;
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };

  // console.log(user);
  return (
    // <div className="bg-white">
    <div className="bg-white fixed top-0 left-0 w-full z-50">
      {/* <div className="flex items-center justify-between mx-auto max-w-6xl h-16"> */}
      <div className="flex items-center justify-between mx-auto max-w-6xl h-16 px-4 md:px-0">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold">
            Job<span className="text-[#F83002]">Portal</span>
          </h1>
        </div>
        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
        <div className="hidden md:flex items-center gap-6 lg:gap-12">
          <ul className="flex items-center font-medium gap-3 lg:gap-5">
            {user && user.role === "recruiter" ? (
              <>
                <li>
                  <Link to="/admin/companies">Companies</Link>
                </li>
                <li>
                  <Link to="/admin/jobs">Jobs</Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/jobs">Jobs</Link>
                </li>
                <li>
                  <Link to="/browser">Browser</Link>
                </li>
              </>
            )}
          </ul>
          {!user ? (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button
                  variant="outline"
                  className="bg-gradient-to-r from-[#f2f1f1] to-[#a5a0a0]"
                >
                  Login
                </Button>
              </Link>
              <Link to="/singup">
                <Button className="bg-gradient-to-r from-[#f04750] to-[#933f43ed]">
                  SingUp
                </Button>
              </Link>
            </div>
          ) : (
            // <Popover>
            //   <PopoverTrigger asChild>
            //     <Avatar className="cursor-pointer">
            //       <AvatarImage
            //         src="https://github.com/shadcn.png"
            //         alt="@shadcn"
            //       />
            //     </Avatar>
            //   </PopoverTrigger>
            //   <PopoverContent className="w-30">
            //     <div className="flex gap-4 space-y-1">
            //       <Avatar className="cursor-pointer">
            //         <AvatarImage
            //           src="https://github.com/shadcn.png"
            //           alt="@shadcn"
            //         />
            //       </Avatar>
            //       <div>
            //         <h1 className="font-medium">Vipin MernStack</h1>
            //         <p className="font-sm text-muted-foreground">
            //           Lorem ipsum dolor sit amet.
            //         </p>
            //       </div>
            //     </div>

            //     <div className="flex flex-col my-2 text-gray-600">
            //       <div className="flex w-fit text-center cursor-pointer">
            //         <User2 />
            //         <Button variant="link">View Profile</Button>
            //       </div>
            //       <div className="flex w-fit text-center cursor-pointer">
            //         <LogOut />
            //         <Button variant="link">Logout</Button>
            //       </div>
            //     </div>
            //   </PopoverContent>
            // </Popover>
            <Popover>
              <PopoverTrigger asChild>
                <div className="cursor-pointer">
                  <Avatar>
                    <AvatarImage src={user?.profile?.profilePhoto} />
                  </Avatar>
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-64 p-4 z-[100] bg-white">
                <div className="flex gap-4 items-center">
                  <Avatar>
                    <AvatarImage src={user?.profile?.profilePhoto} />
                  </Avatar>
                  <div>
                    <h1 className="font-medium">{user?.fullname}</h1>
                    <p className="text-sm text-muted-foreground">
                      {user?.profile?.bio}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col mt-4 text-gray-600">
                  {
                  user && user.role === "student" && (
                    <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 p-1 rounded">
                      <User2 size={18} />
                      <Button variant="link">
                        <Link to="/profile">View Profile</Link>
                      </Button>
                    </div>
                  )}

                  <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 p-1 rounded">
                    <LogOut size={18} />
                    <Button onClick={logoutHandler} variant="link">
                      Logout
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden flex flex-col gap-4 px-4 pb-4 border-t pt-4">
          <ul className="flex flex-col font-medium gap-4">
            {user && user.role === "recruiter" ? (
              <>
                <li>
                  <Link to="/admin/companies" onClick={() => setMobileMenuOpen(false)}>Companies</Link>
                </li>
                <li>
                  <Link to="/admin/jobs" onClick={() => setMobileMenuOpen(false)}>Jobs</Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                </li>
                <li>
                  <Link to="/jobs" onClick={() => setMobileMenuOpen(false)}>Jobs</Link>
                </li>
                <li>
                  <Link to="/browser" onClick={() => setMobileMenuOpen(false)}>Browser</Link>
                </li>
              </>
            )}
          </ul>

          {!user ? (
            <div className="flex flex-col gap-2">
              <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                <Button
                  variant="outline"
                  className="w-full bg-gradient-to-r from-[#f2f1f1] to-[#a5a0a0]"
                >
                  Login
                </Button>
              </Link>
              <Link to="/singup" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full bg-gradient-to-r from-[#f04750] to-[#933f43ed]">
                  SingUp
                </Button>
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-3 text-gray-600 border-t pt-3">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={user?.profile?.profilePhoto} />
                </Avatar>
                <div>
                  <h1 className="font-medium">{user?.fullname}</h1>
                  <p className="text-sm text-muted-foreground">{user?.profile?.bio}</p>
                </div>
              </div>
              {user && user.role === "student" && (
                <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 p-1 rounded">
                  <User2 size={18} />
                  <Button variant="link" onClick={() => setMobileMenuOpen(false)}>
                    <Link to="/profile">View Profile</Link>
                  </Button>
                </div>
              )}
              <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 p-1 rounded">
                <LogOut size={18} />
                <Button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logoutHandler();
                  }}
                  variant="link"
                >
                  Logout
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Navbar;
