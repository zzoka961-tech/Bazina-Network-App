import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react';
import Followunfoolow from '../Follwounfollow/Followunfoolow';

export default function z() {

  async function allsugetion() {
    return await axios.get("https://route-posts.routemisr.com/users/suggestions?limit=15", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  }

  let { data, isLoading, isError } = useQuery({
    queryKey: ["suggestions"],
    queryFn: allsugetion,
    staleTime: 10000,
    retry: 2,
    retryDelay: 3000,
  });
  console.log(data);
  

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="flex items-center gap-3 animate-pulse">
            <div className="w-10 h-10 rounded-full bg-gray-300"></div>
            <div className="flex-1">
              <div className="h-3 w-24 bg-gray-300 rounded mb-1"></div>
              <div className="h-2 w-16 bg-gray-200 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return <p className="text-sm text-red-500">حصلت مشكلة في تحميل الاقتراحات</p>;
  }

  return (
    <>
      {data?.data?.data?.suggestions?.map((suggestion) => (
        <div key={suggestion._id} className="flex items-center gap-3">
          <img
            src={suggestion.photo}
            alt={suggestion.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm text-gray-900 truncate">{suggestion.name}</p>
            <p className="text-xs text-gray-500 truncate">@{suggestion.username}</p>
          </div>
          
           <Followunfoolow id={suggestion._id} />
          
        </div>
      ))}
    </>
  );
}