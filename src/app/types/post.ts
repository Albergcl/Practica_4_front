export type Post = {
  _id: string;
  contenido: string;
  createdAt: string;
  autor: {
    _id: string;
    username: string;
  };

  likes: string[];
  retweets: Retweet[];
  comentarios: Comentario[];
};

export type Retweet = {
    usuario: string;
    fecha: string;
}

export type Comentario = {
    _id: string;
    contenido: string;
    autor: {
        _id: string;
        username: string;
    };
    createdAt: string;
}