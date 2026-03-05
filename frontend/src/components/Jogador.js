import React from "react";

function Jogador({ jogador, onDelete }) {
  return (
    <div className="d-flex justify-content-between align-items-center border rounded p-2 mb-2">
      <span className="fw-bold">
        {jogador.jogador_nome} - {jogador.jogador_idade} - {jogador.jogador_time}
      </span>

      <button
        onClick={() => onDelete(jogador.id)}
        className="btn btn-sm btn-danger"
        title="Excluir"
      >
        X
      </button>
    </div>
  );
}

export default Jogador;