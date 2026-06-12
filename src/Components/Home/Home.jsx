import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router-dom";
import Createcomment from "../../Createcomment/Createcomment";
import Getallsugetion from "../../Getallsugition/Getallsugetion";
import GetNotifications from "../GetNotifications/GetNotifications";
import LikeUnlike from "../../LikeUnlike/LikeUnlike";
import Bookmark from "../../Bookmark/Bookmark";
import Creatpost from "../../Creatpost/Creatpost";

export default function Home() {
  async function getallPosts() {
    return await axios.get("https://route-posts.routemisr.com/posts", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  }

  let { data, isLoading, error, isError } = useQuery({
    queryKey: ["posts"],
    queryFn: getallPosts,
    staleTime: 10000,
    retry: 2,
    retryDelay: 3000,
  });

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto py-5 space-y-6">
        {[1, 2, 3].map((item) => (
          <div key={item} className="bg-white rounded-xl shadow-md p-4 animate-pulse">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gray-300"></div>
              <div className="flex-1">
                <div className="h-4 w-32 bg-gray-300 rounded mb-2"></div>
                <div className="h-3 w-20 bg-gray-200 rounded"></div>
              </div>
            </div>
            <div className="w-full h-80 bg-gray-300 rounded-lg mb-4"></div>
            <div className="flex justify-between mb-4">
              <div className="h-4 w-24 bg-gray-200 rounded"></div>
              <div className="h-4 w-20 bg-gray-200 rounded"></div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="h-10 bg-gray-200 rounded"></div>
              <div className="h-10 bg-gray-200 rounded"></div>
              <div className="h-10 bg-gray-200 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="max-w-2xl mx-auto py-10">
        <div className="bg-white shadow-md rounded-xl p-6 text-center border border-red-100">
          <div className="text-5xl mb-3">⚠️</div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            حصلت مشكلة في تحميل البوستات
          </h2>
          <p className="text-gray-500 mb-4">
            حاول تاني بعد شوية أو تأكد من اتصال الإنترنت
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            إعادة المحاولة
          </button>
        </div>
      </div>
    );
  }

 return (
  <>
    {/* Create Post */}
    <div className="bg-gray-100">
      <div className="max-w-6xl mx-auto px-4 pt-5">
        <Creatpost />
      </div>

      {/* Layout */}
      <div className="max-w-6xl mx-auto px-4 py-5 grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Notifications - desktop only */}
<div className="hidden lg:block lg:col-span-3 sticky top-5 h-[calc(100vh-20px)] overflow-y-auto custom-scroll">
  <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4">
    <h1 className="text-blue-600 font-semibold mb-3 text-center flex items-center justify-center gap-2">
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6V11c0-3.07-1.63-5.64-4.5-6.32V4a1.5 1.5 0 10-3 0v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
  </svg>
  Notifications
</h1>
    <GetNotifications />
  </div>
</div>

        {/* Feed */}
        <div className="lg:col-span-6 space-y-6">

          {data?.data?.data?.posts?.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition"
            >

              {/* user header */}
              <Link to={`/postdetails/${post.id}`}>
                <div className="flex items-center gap-3 p-4">
                  <img
                    src={post.user.photo}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">
                      {post.user.name}
                    </h3>
                    <p className="text-xs text-gray-500">
                      @{post.user.username}
                    </p>
                  </div>
                </div>

                {/* image */}
                {post.image && (
                  <img
                    src={post.image}
                    className="w-full max-h-[500px] object-cover"
                  />
                )}

                {/* stats */}
                <div className="px-4 py-2 flex justify-between text-xs text-gray-500 border-b">
                  <span>💬 {post.commentsCount}</span>
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
              </Link>

              {/* actions */}
              <div className="grid grid-cols-3 border-b">
                <LikeUnlike postId={post.id} likesCount={post.likes.length} />

                <div className="flex items-center justify-center text-sm hover:bg-gray-100 transition">
                  <Createcomment post={post.id} />
                </div>

                <Bookmark post={post.id} />
              </div>

              {/* top comment */}
              {post?.topComment && (
                <div className="px-4 py-3 flex gap-2 items-start">
                  <img
                    src={post.topComment.commentCreator.photo}
                    className="w-7 h-7 rounded-full"
                  />
                  <div className="bg-gray-100 px-3 py-2 rounded-2xl text-sm">
                    <span className="font-semibold block text-xs">
                      {post.topComment.commentCreator.name}
                    </span>
                    {post.topComment.content}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Suggestions - desktop only */}
        <div className="hidden lg:block lg:col-span-3">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sticky top-5">
          <h2 className="font-semibold mb-3 text-gray-800 flex items-center gap-2">
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
  </svg>
  People You May Know
</h2>
            <Getallsugetion />
          </div>
        </div>

      </div>
    </div>
  </>
);
}