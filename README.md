# Práctica 4 — Clon funcional de Twitter

En esta cuarta práctica se implementa un clon funcional (UI + consumo de API) de una red social similar a Twitter usando Next.js.

Demo: https://frontend-p4.vercel.app/

API: https://backend-p4-klvc.onrender.com

Documentación: https://backend-p4-klvc.onrender.com/api/docs/

Diseños: https://excalidraw.com/#json=EnqhViEY3tIiGHibLjiaS,djGmesHrQ5eyqeDaN9lHsA

## Estructura de la web

La aplicación usa el sistema de rutas de Next.js (carpeta `src/app`). El layout global (cabecera común) está en `src/app/layout.tsx` y la cabecera en `src/app/components/Cabecera.tsx`.

Páginas principales:

- `/` (Home): lista de posts con paginación y formulario para publicar.
- `/post/[id]`: detalle del post seleccionado y comentarios.
- `/profile/[id]`: perfil de usuario con sus posts.
- `/login`: login / registro en la misma página.

Ficheros relevantes:

- `src/api/api.ts` — instancia de axios con interceptores para añadir headers.
- `src/app/page.tsx` — lógica de la home (carga de posts y publicación).
- `src/app/components/PostCard.tsx` — componente de cada post.
- `src/app/components/Paginador.tsx` — paginador para moverse entre páginas.
- `src/app/post/[id]/page.tsx` — detalle de post y comentarios.
- `src/app/profile/[id]/page.tsx` — vista de perfil y posts del usuario.
- `src/app/login/page.tsx` — login / registro.

## Funcionalidades principales

- Mostrar posts con paginación usando `/api/home?page=`.
- Publicar nuevos posts desde la home mediante `POST /api/posts`.
- Like y Retweet en cada post (endpoints `/api/posts/:id/like` y `/api/posts/:id/retweet`).
- Página de detalle con información completa del post y formulario de comentarios (`/api/posts/:id/comment`).
- Página de perfil con la lista de posts del usuario (filtrado localmente a partir de la carga paginada).
- Login y registro que guardan el token JWT en `localStorage`.

## Requisitos y notas importantes

1. Todos los endpoints necesitan un header especial `x-nombre` con el nombre de la persona. Esto se añade desde `src/api/api.ts`. Debes modificar ese fichero para que en el header aparezca tu nombre real.
2. Salvo los endpoints de crear cuenta e iniciar sesión, el resto requieren el header `Authorization: Bearer <token>`. El token se guarda en `localStorage` tras el login/registro y el interceptor de `axios` lo añade.
3. Si no hay token de autenticación, la aplicación redirige al usuario al login (comprobado en los componentes que cargan datos).

## Cómo se ha abordado la navegación y los datos anidados

- Navegación:
  - Se usa `useRouter()` de `next/navigation` en la cabecera y en los componentes que necesitan realizar push a otras rutas.
  - Los enlaces a detalle usan `router.push('/post/' + id)`.

- Datos anidados / respuestas variables:
  - La API puede devolver distintos formatos (por ejemplo `res.data.data`, `res.data.posts` o `res.data`). Para evitar errores se normaliza la respuesta donde se lee:

```ts
api.get('/api/home?page=' + page)
  .then((res) => {
    const datos = res.data.data || res.data.posts || res.data;
    setPosts(Array.isArray(datos) ? datos : []);
  })
```

  - Este patrón se aplica en las distintas llamadas para poder tolerar cambios en la estructura de la respuesta.

## Instalación y arranque

1. Clona el repositorio y sitúate en la carpeta:

```bash
git clone <tu-repo>
cd practica_4
```

2. Instala dependencias:

```bash
npm install
```

3. Ejecuta en modo desarrollo:

```bash
npm run dev
```

4. Compilar para producción:

```bash
npm run build
npm run start
```

La app estará disponible en `http://localhost:3000`.