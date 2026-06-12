import React, { useContext, useState } from "react";
import { UserContext } from "../../Context/UserContext";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import GetNotifications from "../GetNotifications/GetNotifications";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  let { Userlogin, Setuserlogin } = useContext(UserContext);
  let navigate = useNavigate();
  function getProfile() {
    return axios.get("https://route-posts.routemisr.com/users/profile-data", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  }
  const { data, isLoading, isError } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
    
  });
  console.log(data?.data?.data?.user);

  function logout() {
    localStorage.removeItem("token");
    Setuserlogin(null); // ← ده المهم
    navigate("/login");
  }

  return (
    <>
      <nav className="bg-white/20 backdrop-blur-md rounded-b-2xl text-white shadow-md fixed top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="text-2xl font-bold text-cyan-400"><Link to='/' >Bazina</Link></div>

            {/* Links */}

            {/* Dropdown */}
            <div className="flex">
              {Userlogin ? (
                <div className="relative">
                  <img
                    src={data?.data?.data?.user.photo}
                    alt="profile"
                    onClick={() => setOpen(!open)}
                    className="w-10 h-10 rounded-full cursor-pointer border-2 border-cyan-400"
                  />

                  <div
                    className={`absolute right-0 mt-3  bg-zinc-900 rounded-xl shadow-xl border border-zinc-700 transition-all duration-300 ${
                      open
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-2"
                    }`}
                  >
                    <div className="p-4 border-b border-zinc-700">
                      <h3 className="font-semibold">
                        {data?.data?.data?.user.name}
                      </h3>
                      <p className="text-sm text-gray-400">
                        {data?.data?.data?.user.email}
                      </p>
                    </div>

                    <ul className="p-2 space-y-1">
  <li>
    <Link
      to="/profile"
      className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-zinc-800"
    >
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
      </svg>
      Profile
    </Link>
  </li>

  <li>
    <Link
      to="/notifications"
      className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-zinc-800"
    >
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6V11c0-3.07-1.63-5.64-4.5-6.32V4a1.5 1.5 0 10-3 0v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
      </svg>
      Notifications
    </Link>
  </li>

  <li>
    <Link
      to="/Getbookmarks"
      className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-zinc-800"
    >
      <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" fill="currentColor">
        <path d="M0 64C0 28.7 28.7 0 64 0L320 0c35.3 0 64 28.7 64 64l0 417.1c0 25.6-28.5 40.8-49.8 26.6L192 412.8 49.8 507.7C28.5 521.9 0 506.6 0 481.1L0 64z"/>
      </svg>
      Bookmarks
    </Link>
  </li>

  <li>
 <Link
  to="/suggestions"
  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-zinc-800"
>
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
  </svg>
   People You May Know
</Link>
<Link
  to="/ChangePassword"
  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-zinc-800"
>
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
  </svg>
  Change Password
</Link>
  </li>

  <li>
    <button
      onClick={logout}
      className="flex items-center gap-2 w-full text-left px-3 py-2 rounded-lg hover:bg-red-500/20 text-red-400"
    >
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M10 17l1.41-1.41L8.83 13H20v-2H8.83l2.58-2.59L10 7l-5 5 5 5z"/>
      </svg>
      Logout
    </button>
  </li>
</ul>
                  </div>
                </div>
              ) : (
                <ul className="hidden md:flex items-center gap-8 font-medium m-2">
                  <li>
                    <a
                      href="/Login"
                      className="hover:text-cyan-400 duration-200 text-black"
                    >
                      Login
                    </a>
                  </li>
                  <li>
                    <a
                      href="/Register"
                      className="hover:text-cyan-400 duration-200 text-black"
                    >
                      Register
                    </a>
                  </li>
                </ul>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* هذا الـ div يعوّض ارتفاع الناف بار عشان المحتوى ميتغطاش */}
      <div className="h-17" />
    </>
  );
}
