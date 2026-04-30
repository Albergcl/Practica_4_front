"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/api/api";

const LoginPage = () => {
  const router = useRouter();

  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);

  const storageData = (res: any) => {
    localStorage.setItem("token", res.data.token);

    const usuario = res.data.user || res.data.usuario || res.data;

    if (usuario && usuario._id) localStorage.setItem("userId", usuario._id);

    router.push("/");
  };

  const login = () => {
    setLoading(true);

    api.post("/api/auth/login", {
      email: email,
      password: password,
    })
      .then((res) => {
        storageData(res);
      })
      .catch((err) => {
        alert(JSON.stringify(err.response?.data));
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const register = () => {
    setLoading(true);

    api.post("/api/auth/register", {
      username: username,
      email: email,
      password: password,
    })
      .then((res) => {
        storageData(res);
      })
      .catch((err) => {
        alert(JSON.stringify(err.response?.data));
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="loginPage">
      <div className="loginCard">
        <h1>{mode === "login" ? "Iniciar sesión" : "Crear cuenta"}</h1>

        {mode === "register" && (
          <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        )}

        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

        <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} />

        {mode === "login" ? (
          <button disabled={loading} onClick={login}>
            {loading ? "Entrando..." : "Entrar"}
          </button>
        ) : (
          <button disabled={loading} onClick={register}>
            {loading ? "Registrando..." : "Registrarse"}
          </button>
        )}

        <button className="secondaryButton"
          onClick={() => {
            if (mode === "login") {
              setMode("register");
            } else {
              setMode("login");
            }
          }}
        >
          Cambiar a {mode === "login" ? "registro" : "login"}
        </button>
      </div>
    </div>
  );
}

export default LoginPage;