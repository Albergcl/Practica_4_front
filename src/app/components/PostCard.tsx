"use client";

import { useRouter } from "next/navigation";
import api from "@/api/api";
import { Post } from "../types/post";

const PostCard = ({ post }: any) => {
  const router = useRouter();

  return (
    <div className="post">
      <div onClick={() => router.push("/post/" + post._id)}>
        <p className="postContent">{post.contenido}</p>
        <p className="postAuthor">Autor: {post.autor ? post.autor.username : "Sin autor"}</p>
        <p className="postStats">Likes: {post.likes ? post.likes.length : 0} | Retweets: {post.retweets ? post.retweets.length : 0}</p>
      </div>

      <div className="postButtons">
      <button
        onClick={(e) => {
          e.stopPropagation();
          
          api.post("/api/posts/" + post._id + "/like")
            .then(() => window.location.reload())
            .catch((err) => console.log(err.response?.data));
        }}
      >
        Like
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();

          api.post("/api/posts/" + post._id + "/retweet")
            .then(() => window.location.reload())
            .catch((err) => console.log(err.response?.data));
        }}
      >
        Retweet
      </button>
      </div>
    </div>
  );
}

export default PostCard;