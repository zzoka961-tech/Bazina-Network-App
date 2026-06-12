import React from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Replaycomment from "../../replaycomment/replaycomment";
import GetCommentReplies from "../../GetCommentReplies/GetCommentReplies.";
import DeleteComment from "../../DeleteComment/DeleteComment";
import UpdateComment from "../../UpdateComment/UpdateComment";

export default function Getallcomment({ postId }) {
  function getallcomment() {
    return axios.get(
      `https://route-posts.routemisr.com/posts/${postId}/comments?page=1&limit=10`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
  }

  const { data, isLoading, isError } = useQuery({
    queryKey: ["getallcomment", postId],
    queryFn: getallcomment,
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading)
    return (
      <div className="space-y-3 p-2">
        <div className="flex gap-2">
          <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse"></div>
          <div className="flex-1 h-14 rounded-2xl bg-gray-200 animate-pulse"></div>
        </div>

        <div className="flex gap-2">
          <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse"></div>
          <div className="flex-1 h-14 rounded-2xl bg-gray-200 animate-pulse"></div>
        </div>

        <div className="flex gap-2">
          <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse"></div>
          <div className="flex-1 h-14 rounded-2xl bg-gray-200 animate-pulse"></div>
        </div>
      </div>
    );

  if (isError)
    return (
      <p className="text-center text-red-500">
        Error loading comments
      </p>
    );

  return (
    <div className="space-y-4">
      {data?.data?.data?.comments?.map((comment) => (
        <div key={comment._id} className="flex gap-2">
          {/* Avatar */}
          <img
            src={comment?.commentCreator?.photo}
            alt={comment?.commentCreator?.name}
            loading="lazy"
            className="w-10 h-10 rounded-full object-cover flex-shrink-0"
          />

          <div className="flex-1 min-w-0">
            {/* Comment Bubble */}
            <div className="bg-gray-100 rounded-2xl px-3 py-2 max-w-full">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-semibold text-sm text-gray-900">
                    {comment?.commentCreator?.name}
                  </h4>

                  <p className="text-sm text-gray-800 break-words mt-1">
                    {comment?.content}
                  </p>
                </div>

                {/* Update & Delete */}
             
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 mt-1 ml-2 text-xs text-gray-500">
              <button className="font-medium hover:text-black transition">
                Like
              </button>

              <Replaycomment
                postId={postId}
                commentId={comment._id}
              />

              <span>
                {new Date(comment?.createdAt).toLocaleString()}
              </span>
            </div>

            {/* Replies */}
            <div className="ml-6 mt-3 border-l border-gray-200 pl-3">
              <GetCommentReplies
                postId={postId}
                commentId={comment._id}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}