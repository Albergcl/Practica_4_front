"use client";

const Paginador = ({ pagina, setPagina }: { pagina: number; setPagina: (pagina: number) => void }) => {
  return (
    <div className="paginador">
      <button onClick={() => {
          if (pagina > 1) { setPagina(pagina - 1) }
        }}
      >
        Anterior
      </button>

      <span>Página {pagina}</span>

      <button onClick={() => setPagina(pagina + 1)}>Siguiente</button>
    </div>
  );
}

export default Paginador;