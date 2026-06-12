import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import React, { useState } from 'react';

export default function Followunfollow({ id }) {
  const [isFollowed, setIsFollowed] = useState(false);

  const { mutate: follow, isPending } = useMutation({
   mutationFn: () =>
  axios.put(
    `https://route-posts.routemisr.com/users/${id}/follow`,
    {},
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  )
  .then((res) => {
    console.log(res?.data);
  })
  .catch((err) => {
    console.log(err);
  }),
    onSuccess: () => {
      setIsFollowed(true);
      
    },
  });

  return (
    <button
      onClick={() => !isFollowed && follow()}
      disabled={isPending}
      className={`shrink-0 text-xs font-semibold px-3 py-2 rounded-md transition disabled:opacity-50 
        ${isFollowed 
          ? "text-gray-600 bg-gray-100 hover:bg-gray-200" 
          : "text-blue-600 bg-blue-50 hover:bg-blue-100"
        }`}
    >
      {isPending ? "..." : isFollowed ? "✓ Following" : "+ Follow"}
    </button>
  );
}