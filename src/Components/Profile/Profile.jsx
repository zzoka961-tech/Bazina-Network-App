import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import UploadProfilePhoto from "../../UploadProfilePhoto/UploadProfilePhoto";
import GetUserPosts from "../../GetUserPosts/GetUserPosts";
import Drobdawn from "../../Drobdawn/Drobdawn";

export default function Profile() {
  function getProfile() {
    return axios.get("https://route-posts.routemisr.com/users/profile-data", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  }
  const { data, isLoading, isError } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfile
  });
  console.log(data?.data?.data?.user);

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

          {/* Buttons */}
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
  if (isError) return <div>Error occurred</div>;

  return (
<>
<div className="max-w-2xl mx-auto rounded-lg bg-white shadow">

  {/* COVER */}
  <div className="h-40 bg-blue-300 relative">
    {/* ممكن تحط cover image هنا */}
  </div>

  {/* PROFILE PIC */}
  <div className="px-4 relative">
    <img
      src={data?.data?.data?.user?.photo}
      className="w-32 h-32 rounded-full border-4 border-white object-cover -mt-16"
    />
    


  </div>
  <UploadProfilePhoto/>

  {/* NAME + BUTTONS */}
  <div className="px-4 mt-2 flex justify-between items-center">
    <div>
      <h2 className="text-2xl font-bold">
        {data?.data?.data?.user?.name}
      </h2>
      <p className="text-gray-500">
        @{data?.data?.data?.user?.username}
      </p>
    </div>

    {/* Buttons like Facebook */}
    <div className="flex gap-2">
      <button className="bg-blue-600 text-white px-4 py-1 rounded-md text-sm">
        Add Friend
      </button>
      <button className="bg-gray-200 px-4 py-1 rounded-md text-sm">
        Message
      </button>
    </div>
  </div>

  {/* STATS */}
  <div className="flex gap-6 px-4 mt-4 text-sm text--700 border-t pt-3">

    <div>
      <span className="font-bold">
        {data?.data?.data?.user?.followers?.length || 0}
      </span>{" "}
      Followers
    </div>

    <div>
      <span className="font-bold">
        {data?.data?.data?.user?.following?.length || 0}
      </span>{" "}
      Following
    </div>

  </div>

  {/* TABS (زي فيسبوك) */}
  <div className="flex gap-6 px-4 mt-4 border-t pt-3 text-sm font-medium text-gray-600">
    <span className="border-b-2 border-blue-600 pb-2 text-blue-600">
      Posts
    </span>
    <span>About</span>
    <span>Photos</span>
    <span>Friends</span>
  </div>

  {/* INFO SECTION */}
  <div className="p-4 text-sm text-gray-700 space-y-2">

    <p>📧 {data?.data?.data?.user?.email}</p>

    <p>🚻 {data?.data?.data?.user?.gender}</p>

    <p>
      🎂 {data?.data?.data?.user?.dateOfBirth}
    </p>

    <p>
      📅 Joined {new Date(data?.data?.data?.user?.createdAt).toLocaleDateString()}
    </p>

  
  </div>
  

</div>
<GetUserPosts userid={data?.data?.data?.user?._id} />


</>
  )
}
