import { useQuery } from '@tanstack/react-query'
import axios from 'axios';
import React from 'react'

export default function GetCommentReplies({ postId, commentId }) {
    
  function getallcommentreplay() {
    return axios.get(
      `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}/replies?page=1&limit=10`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
  }

  const { data, isLoading, isError } = useQuery({
    queryKey: ["getallcommentrep", postId, commentId],
    queryFn: getallcommentreplay,
  });

  if (isLoading)
    return (
      <div className="p-3 space-y-2">
        <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
      </div>
    );
  if (isError) return <p>Error loading replies</p>;

  return (
    <div className="ml-10 mt-2 space-y-2">
      {data?.data?.data?.replies?.map((reply) => (
        <div key={reply._id} className="flex items-start gap-2">
          <img
            src={reply?.commentCreator?.photo}
            alt="user"
            className="w-7 h-7 rounded-full object-cover flex-shrink-0"
          />
          <div className="bg-gray-100 rounded-2xl px-3 py-2 max-w-xs">
            <p className="text-xs font-semibold text-gray-800">
              {reply?.commentCreator?.name}
            </p>
            <p className="text-sm text-gray-700">{reply?.content}</p>
            {reply?.image && (
              <img
                src={reply.image}
                alt="reply"
                className="mt-2 rounded-xl max-w-[200px] object-cover"
              />
            )}
            <span className="text-xs text-gray-400 mt-1 block">
              {new Date(reply?.createdAt).toLocaleString()}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}