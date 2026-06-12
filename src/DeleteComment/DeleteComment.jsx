import { useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import toast from 'react-hot-toast'

export default function DeleteComment({commentId,postId}) {
    let queryClient=useQueryClient()
 
  function Delete() {
    return axios.delete(`https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }).then((res) => {
      if (res) {
        toast.success("post deleted successfully")
        queryClient.invalidateQueries({
          queryKey: ["getallcomment"]
        })
      }
    }).catch((err) => {
      console.log(err);
    })
  }

  return (
    <button
  onClick={() => Delete()}
  className="flex items-center gap-2 px-3 py-1.5 text-sm text-red-500 hover:bg-red-50 rounded-lg transition"
>
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
  Delete
</button>
  )
}