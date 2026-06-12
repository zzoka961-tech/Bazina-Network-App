import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router-dom";
import Getallcomment from "./Getallcomment/Getallcomment";

export default function Postdetails() {
  const { id } = useParams();

  async function getPostDetails() {
    const { data } = await axios.get(
      `https://route-posts.routemisr.com/posts/${id}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    return data;
  }

  const { data, isLoading, isError } = useQuery({
    queryKey: ["postdetails", id],
    queryFn: getPostDetails,
  });

 if (isLoading) {
  return (
    <div className="max-w-2xl mx-auto py-5 space-y-6">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="bg-white rounded-xl shadow-md p-4 animate-pulse"
        >
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gray-300"></div>

            <div className="flex-1">
              <div className="h-4 w-32 bg-gray-300 rounded mb-2"></div>
              <div className="h-3 w-20 bg-gray-200 rounded"></div>
            </div>
          </div>

          {/* Image */}
          <div className="w-full h-80 bg-gray-300 rounded-lg mb-4"></div>

          {/* Stats */}
          <div className="flex justify-between mb-4">
            <div className="h-4 w-24 bg-gray-200 rounded"></div>
            <div className="h-4 w-20 bg-gray-200 rounded"></div>
          </div>

        
        </div>
      ))}
    </div>
  );
}

  const post = data?.data?.post;
  console.log(post);

  return (
    <div className="max-w-2xl mx-auto py-5">
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        
        {/* HEADER */}
        <div className="flex items-center gap-3 p-4">
          <img
            src={post?.user?.photo}
            className="w-12 h-12 rounded-full object-cover"
          />

          <div>
            <h3 className="font-semibold">
              {post?.user?.name}
            </h3>
            <p className="text-sm text-gray-500">
              @{post?.user?.username}
            </p>
          </div>
        </div>

        {/* IMAGE */}
        {post?.image && (
          <img
            src={post.image}
            className="w-full max-h-[600px] object-cover"
          />
        )}

        {/* STATS */}
        <div className="px-4 py-3 flex justify-between text-sm text-gray-500 border-b">
          <span>👍 {post?.likes?.length || 0} Likes</span>
          <span>💬 {post?.commentsCount || 0} Comments</span>
        </div>

     <Getallcomment postId={id} />

      </div>
    </div>
  );
}
