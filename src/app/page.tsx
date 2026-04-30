"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/api/api";
import PostCard from "@/app/components/PostCard";
import Paginador from "@/app/components/Paginador";

const Home = () => {
  const router = useRouter();
  const [posts, setPosts] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadPosts = () => {
    setError("");

    api.get("/api/home?page=" + page)
      .then((res) => {
        const datos = res.data.data || res.data.posts || res.data;
        setPosts(Array.isArray(datos) ? datos : []);
      })
      .catch((err) => {
        console.log(err.response?.data);
        setError("No se han podido cargar los posts");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    setLoading(true);
    loadPosts();
  }, [page]);

  const publicar = () => {
    if (content.trim() === "") {
      alert("Escribe algo");
      return;
    }

    const texto = content;
    setContent("");

    api.post("/api/posts", {
      contenido: texto,
    })
      .then(() => {
        loadPosts();
      })
      .catch((err) => {
        console.log(err.response?.data);
        alert("Error al publicar");
      });
  };

  return (
    <div>
      <h1>Fake Twitter Home Page</h1>
      <div className="caja">
        <textarea
          placeholder="Publica algo..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button onClick={publicar}>Publicar</button>
      </div>

      <h2>Últimos posts</h2>

      {loading && posts.length === 0 && <p>Loading posts...</p>}

      {error !== "" && <p>{error}</p>}

      {posts.map((post, index) => (
        <PostCard key={post._id || index} post={post} />
      ))}

      {!loading && posts.length === 0 && error === "" && (
        <p>No hay posts todavía</p>
      )}

      <Paginador pagina={page} setPagina={setPage} />
    </div>
  );
}

export default Home;