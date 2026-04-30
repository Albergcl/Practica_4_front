"use client";

import { useEffect, useState } from "react";
import api from "@/api/api";
import PostCard from "@/app/components/PostCard";
import Paginador from "@/app/components/Paginador";

const ProfilePage = () => {
  const [user, setUser] = useState<any>(null);
  const [userPosts, setUserPosts] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const loadProfile = () => {
    setLoading(true);

    api.get("/api/users/me")
      .then((res) => {
        const usuario = res.data.user || res.data;
        setUser(usuario);

        return api.get("/api/home?page=" + page).then((p) => {
          const postsResponses =
            p.data.data ||
            p.data.posts ||
            p.data;

          const filtrados = Array.isArray(postsResponses)
            ? postsResponses.filter((post: any) => {
                return post.autor?.username === usuario.username;
              })
            : [];

          setUserPosts(filtrados);
        });
      })
      .catch((err) => {
        alert("Error al cargar el perfil: " + (err.response?.data?.message || err.message));
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    loadProfile();
  }, [page]);

  if (loading) {
    return <h1>Loading profile...</h1>;
  }

  if (!user) {
    return <h1>User not found</h1>;
  }

  return (
    <div>
      <h1>Perfil</h1>

      <div className="caja">
        <p>Usuario: {user.username || user.nombre || user.email || "Sin nombre"}</p>
        <p>Bio: {user.bio || "Sin bio"}</p>
        <p>Seguidores: {user.followersCount || user.followers?.length || 0}</p>
        <p>Siguiendo: {user.followingCount || user.following?.length || 0}</p>
      </div>

      <h2>Posts del usuario</h2>

      {userPosts.length === 0 && <p>No hay posts de este usuario</p>}

      {userPosts.map((post, index) => (
        <PostCard
          key={post._id || index}
          post={post}
          onActualizar={loadProfile}
        />
      ))}

      <Paginador pagina={page} setPagina={setPage} />
    </div>
  );
}

export default ProfilePage;