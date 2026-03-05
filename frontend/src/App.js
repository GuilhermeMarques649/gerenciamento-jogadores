import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import JogadorList from "./components/JogadorList";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [jogadorList, setJogadorList] = useState([]);
  const [jogadorNome, setJogadorNome] = useState("");
  const [jogadorIdade, setJogadorIdade] = useState("");
  const [jogadorTime, setJogadorTime] = useState("");

  const carregarJogadores = () => {
    axios
      .get(`${API_URL}/jogadores`)
      .then((res) => setJogadorList(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    carregarJogadores();
  }, []);

  const adicionaJogador = () => {
    const jogador = {
      jogador_nome: jogadorNome,
      jogador_idade: Number(jogadorIdade),
      jogador_time: jogadorTime,
    };

    axios
      .post(`${API_URL}/jogadores`, jogador)
      .then(() => {
        // limpa inputs e recarrega a lista sem reload
        setJogadorNome("");
        setJogadorIdade("");
        setJogadorTime("");
        carregarJogadores();
      })
      .catch((err) => console.log(err));
  };

  const excluiJogador = (id) => {
    axios
      .delete(`${API_URL}/jogadores/${id}`)
      .then(() => carregarJogadores())
      .catch((err) => console.log(err));
  };

  return (
    <div className="container">
      <div
        className="mt-3 justify-content-center align-items-center mx-auto"
        style={{ width: "60vw", backgroundColor: "#ffffff" }}
      >
        <h2 className="text-center text-white bg-success card mb-2">
          Gerenciamento de Jogadores
        </h2>

        <h6 className="card text-center text-white bg-success mb-2 pb-1">
          Informações de Jogador
        </h6>

        <div className="card-body text-center">
          <h5 className="card text-center text-white bg-dark mb-2">
            Cadastro do Jogador
          </h5>

          <span className="card-text">
            <input
              value={jogadorNome}
              onChange={(e) => setJogadorNome(e.target.value)}
              className="mb-2 form-control"
              placeholder="Informe o Nome do Jogador"
            />

            <input
              value={jogadorIdade}
              onChange={(e) => setJogadorIdade(e.target.value)}
              className="mb-2 form-control"
              placeholder="Informe a Idade"
            />

            <input
              value={jogadorTime}
              onChange={(e) => setJogadorTime(e.target.value)}
              className="mb-2 form-control"
              placeholder="Informe o Time"
            />

            <button
              onClick={adicionaJogador}
              className="btn btn-outline-success mb-4"
            >
              Cadastrar
            </button>
          </span>

          <h5 className="card text-center text-white bg-dark pb-1">
            Lista de Jogadores
          </h5>

          <div className="mt-2">
            <JogadorList jogadorList={jogadorList} onDelete={excluiJogador} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;