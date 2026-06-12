import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

function getNotifications() {
  return axios.get(
    "https://route-posts.routemisr.com/notifications?unread=false&page=1&limit=10",
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getNotifMessage(type) {
  switch (type) {
    case "comment_post":
      return "علق على منشورك";
    case "like_post":
      return "أعجب بمنشورك";
    case "follow":
      return "بدأ يتابعك";
    default:
      return type;
  }
}

export default function GetNotifications() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["notifications"],
    queryFn: getNotifications,
    staleTime: 10000,
    retry: 2,
    retryDelay: 3000,
  });

  const notifications = data?.data?.data?.notifications;

  if (isLoading)
    return <p className="text-center text-gray-500 py-6">جاري التحميل...</p>;

  if (isError)
    return <p className="text-center text-red-500 py-6">حدث خطأ!</p>;

  return (
    <div className="max-w-xl mx-auto bg-white rounded-xl shadow-sm overflow-hidden">
      {notifications?.length === 0 && (
        <p className="text-center text-gray-500 py-6">
          لا توجد إشعارات
        </p>
      )}

      {notifications?.map((notif) => (
        <div
          key={notif._id}
          className={`flex gap-3 p-4 border-b cursor-pointer transition hover:bg-gray-50 ${
            !notif.isRead ? "bg-blue-50" : "bg-white"
          }`}
        >
          {/* صورة المستخدم */}
          <img
            src={notif.actor.photo}
            alt={notif.actor.name}
            className="w-11 h-11 rounded-full object-cover flex-shrink-0"
          />

          {/* المحتوى */}
          <div className="flex-1">
            <p className="text-sm leading-snug">
              <span className="font-semibold text-gray-900">
                {notif.actor.name}{" "}
              </span>

              <span className="text-gray-700">
                {getNotifMessage(notif.type)}
              </span>
            </p>

            {/* بوست */}
            {notif.entity?.body && (
              <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                "{notif.entity.body}"
              </p>
            )}

            {/* صورة بوست */}
            {notif.entity?.image && (
              <img
                src={notif.entity.image}
                alt="post"
                className="w-12 h-12 rounded-md mt-2 object-cover border"
              />
            )}

            {/* وقت */}
            <p className="text-[11px] text-gray-400 mt-1">
              {formatDate(notif.createdAt)}
            </p>
          </div>

          {/* نقطة unread */}
          {!notif.isRead && (
            <div className="w-2.5 h-2.5 bg-blue-500 rounded-full mt-2" />
          )}
        </div>
      ))}
    </div>
  );
}