import { createContext } from "react";
import axios from "axios";

export let PostContext = createContext();

export function PostContextProvider({ children }) {
  function getPosts() {
   return axios.get("https://route-posts.routemisr.com/posts", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
    .then((res) => {
      return res.data.data.posts;
    })
    .catch((err) => {
     return err;
    });
  }

  return (
    <PostContext.Provider value={{ getPosts }}>
      {children}
    </PostContext.Provider>
  );
}