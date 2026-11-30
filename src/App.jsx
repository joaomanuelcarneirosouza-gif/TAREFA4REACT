
import { useState } from "react";
import "./App.css";

function Calculadora() {
  const [expressao, setExpressao] = useState("");
  const [resultado, setResultado] = useState("");

  function calcular() {
    try {
      if (!expressao.trim()) {
        setResultado("Digite uma expressão!");
        return;
      }

      if (!/^[0-9+\-*/().\s]+$/.test(expressao)) {
        setResultado("Expressão inválida!");
        return;
      }

      const valor = Function('"use strict"; return (' + expressao + ')')();

      if (!Number.isFinite(valor)) {
        setResultado("Resultado inválido!");
        return;
      }

      setResultado(valor);
    } catch {
      setResultado("Erro ao calcular!");
    }
  }

  return (
    <div className="calculadora">
      <h1>Calculadora React</h1>

      <input
        type="text"
        placeholder="Ex: 10 + 5 * 2"
        value={expressao}
        onChange={(e) => setExpressao(e.target.value)}
      />

      <button onClick={calcular}>
        Calcular
      </button>

      <h2>Resultado: {resultado}</h2>
    </div>
  );
}

export default Calculadora;
