import React from "react";
import Jogador from "./Jogador";

function JogadorList({ jogadorList, onDelete }) {
  return (
    <div>
      {jogadorList.map((jogador) => (
        <Jogador jogador={jogador} key={jogador.id} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default JogadorList;