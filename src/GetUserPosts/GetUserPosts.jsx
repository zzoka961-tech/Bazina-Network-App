import { useQuery } from '@tanstack/react-query'
import axios from 'axios';
import { Link } from 'react-router-dom';
import LikeUnlike from '../LikeUnlike/LikeUnlike';
import Createcomment from '../Createcomment/Createcomment';
import Bookmark from '../Bookmark/Bookmark';
import Drobdawn from '../Drobdawn/Drobdawn';
import UpdatePost from '../UpdatePost';
import DeletePost from '../DeletePost/DeletePost';

export default function GetUserPosts({ userid }) {
  function getposts() {
    
    return axios.get(
      `https://route-posts.routemisr.com/users/${userid}/posts`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
  }

  const { data } = useQuery({
    queryKey: ["getpost", userid],
    queryFn: getposts,
    enabled: !!userid,
  });

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {data?.data?.data?.posts?.map((post) => (
        <div
          key={post.id}
          className="relative bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden transition hover:shadow-lg"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 relative">
            
            {/* User Info */}
            <Link to={`/postdetails/${post.id}`} className="flex items-center gap-3">
              <img
                src={post.user.photo}
                alt={post.user.name}
                className="w-11 h-11 rounded-full object-cover border"
              />
              <div className="leading-tight">
                <h3 className="font-semibold text-gray-900 text-sm">
                  {post.user.name}
                </h3>
                <p className="text-xs text-gray-500">
                  @{post.user.username}
                </p>
              </div>
            </Link>

            {/* Dropdown + UpdatePost */}
            <div className="flex items-center gap-2">
              <UpdatePost postId={post.id} />
              <DeletePost postId={post.id}/>
              
            </div>

          </div>

          <Link to={`/postdetails/${post.id}`} className="block">
            {/* Image */}
            {post.image && (
              <img
                src={post.image}
                alt="post"
                className="w-full max-h-[520px] object-cover"
              />
            )}

            {/* Meta */}
            <div className="px-4 py-2 flex items-center justify-between text-xs text-gray-500 border-t border-gray-100">
              <span>💬 {post.commentsCount} comments</span>
              <span>
                {new Date(post.createdAt).toLocaleDateString()}
              </span>
            </div>
          </Link>

          {/* Actions */}
          <div className="grid grid-cols-3 border-t border-gray-100 bg-gray-50">
            <div className="flex items-center justify-center py-2 hover:bg-gray-100 transition">
              <LikeUnlike
                postId={post.id}
                likesCount={post.likes.length}
              />
            </div>

            <div className="flex items-center justify-center py-2 hover:bg-gray-100 transition">
              <Createcomment post={post.id} />
            </div>

            <div className="flex items-center justify-center py-2 hover:bg-gray-100 transition">
              <Bookmark post={post.id} />
            </div>
          </div>

          {/* Top comment */}
          {post?.topComment && (
            <div className="px-4 py-3 flex gap-2 items-start bg-gray-50">
              <img
                src={post.topComment.commentCreator.photo}
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className="bg-white border border-gray-100 px-3 py-2 rounded-2xl text-sm shadow-sm w-full">
                <span className="font-semibold text-gray-900 block text-xs">
                  {post.topComment.commentCreator.name}
                </span>
                <span className="text-gray-700">
                  {post.topComment.content}
                </span>
              </div>
            </div>
          )}

        </div>
      ))}
    </div>
  );
}