import { useQuery } from '@tanstack/react-query';
import axios from 'axios'
import React from 'react'

export default function Getbookmarks() {
    function Getallbookmarks(){
     return axios.get(
      "https://route-posts.routemisr.com/users/bookmarks",
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
  }
  let { data, isLoading, isError } = useQuery({
    queryKey: ["Bookmark"],
    queryFn: Getallbookmarks,
  
  });
  console.log(data?.data
);


  return (
  <>
{data?.data?.data?.bookmarks?.map((item) => (
  <div
    key={item._id}
    className="w-full max-w-md mx-auto bg-white p-4 rounded-lg shadow mb-4 hover:shadow-lg transition"
  >
    {/* User Info */}
    <div className="flex items-center gap-3 mb-3">
      <img
        src={item.user?.photo || "/default-avatar.png"}
        alt={item.user?.name || "user"}
        className="w-10 h-10 rounded-full object-cover"
        loading="lazy"
      />

      <div>
        <p className="font-semibold text-sm sm:text-base">
          {item.user?.name || "Unknown"}
        </p>
        <p className="text-xs sm:text-sm text-gray-500">
          @{item.user?.username || "user"}
        </p>
      </div>
    </div>

    {/* Post Body */}
    <p className="mb-3 text-sm sm:text-base break-words">
      {item.body}
    </p>

    {/* Image */}
    {item.image && (
      <img
        src={item.image}
        alt="post"
        className="w-full rounded-lg mb-3 object-cover max-h-96"
        loading="lazy"
      />
    )}

    {/* Stats */}
    <div className="text-xs sm:text-sm text-gray-500 flex justify-between">
      <span>👍 {item.likesCount ?? 0}</span>
      <span>💬 {item.commentsCount ?? 0}</span>
      <span>🔁 {item.sharesCount ?? 0}</span>
    </div>
  </div>
))}

  </>
  )
}
