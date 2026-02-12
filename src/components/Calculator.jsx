import { useState } from "react";
import "./Calculator.css";

export default function Calculator() {
  const [stake, setStake] = useState("");
  const [profitPercent, setProfitPercent] = useState("");
  const [oddReferencia, setOddReferencia] = useState("");
  const [results, setResults] = useState(null);

  const calculateOdds = () => {
    const bancaTotal = parseFloat(stake);
    const profitPercentValue = parseFloat(profitPercent);
    const oddRef = parseFloat(oddReferencia);

    if (!bancaTotal || !profitPercentValue || !oddRef) {
      alert("Por favor, preencha todos os campos com valores válidos");
      return;
    }

    if (bancaTotal <= 0) {
      alert("A Banca Total deve ser maior que zero");
      return;
    }

    if (profitPercentValue <= 0) {
      alert("O Lucro desejado deve ser maior que zero");
      return;
    }

    if (oddRef <= 1) {
      alert("A Odd de Referência deve ser maior que 1.00");
      return;
    }

    // FÓRMULA MURALHA: Dividir a banca total entre as duas apostas

    // Passo 1: Calcular quanto apostar na odd de referência
    // Stake_Principal = (Banca_Total * (1 + Meta_Lucro)) / Odd_Principal
    const targetProfit = bancaTotal * (profitPercentValue / 100);
    const retornoAlvo = bancaTotal * (1 + profitPercentValue / 100);
    const stakePrincipal = retornoAlvo / oddRef;

    // Passo 2: Calcular a reserva (o que sobra da banca)
    // Reserva = Banca_Total - Stake_Principal
    const reserva = bancaTotal - stakePrincipal;

    // Passo 3: Calcular a Odd Alvo para a cobertura
    // Odd_Alvo = Retorno_Alvo / Reserva
    const oddContra = retornoAlvo / reserva;

    // Retornos em cada cenário
    const returnIfRefWins = stakePrincipal * oddRef;
    const returnIfContraWins = reserva * oddContra;

    // Lucros em cada cenário
    const profitIfRefWins = returnIfRefWins - bancaTotal;
    const profitIfContraWins = returnIfContraWins - bancaTotal;

    setResults({
      stakePrincipal: stakePrincipal.toFixed(2),
      reserva: reserva.toFixed(2),
      oddContra: oddContra.toFixed(2),
      targetProfit: targetProfit.toFixed(2),
      returnIfRefWins: returnIfRefWins.toFixed(2),
      returnIfContraWins: returnIfContraWins.toFixed(2),
      profitIfRefWins: profitIfRefWins.toFixed(2),
      profitIfContraWins: profitIfContraWins.toFixed(2),
      bancaTotal: bancaTotal.toFixed(2),
      retornoAlvo: retornoAlvo.toFixed(2),
    });
  };

  const resetForm = () => {
    setStake("");
    setProfitPercent("");
    setOddReferencia("");
    setResults(null);
  };

  return (
    <div className="calculator-container">
      <div className="calculator-card">
        <h1 className="calculator-title">
          <span className="title-icon">🎯</span>
          Calculadora de Odds
          <span className="title-subtitle">Under/Over · Trading Esportivo</span>
        </h1>

        <div className="input-section">
          <div className="input-group">
            <label htmlFor="stake">
              <span className="label-icon">💰</span>
              Stake (Investimento)
            </label>
            <input
              id="stake"
              type="number"
              step="0.01"
              min="0"
              placeholder="Ex: 100.00"
              value={stake}
              onChange={(e) => setStake(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="profit">
              <span className="label-icon">📈</span>
              Lucro Desejado (%)
            </label>
            <input
              id="profit"
              type="number"
              step="0.1"
              min="0"
              placeholder="Ex: 10"
              value={profitPercent}
              onChange={(e) => setProfitPercent(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="oddRef">
              <span className="label-icon">🎲</span>
              Odd de Referência
            </label>
            <input
              id="oddRef"
              type="number"
              step="0.01"
              min="1.01"
              placeholder="Ex: 2.00"
              value={oddReferencia}
              onChange={(e) => setOddReferencia(e.target.value)}
            />
          </div>

          <div className="button-group">
            <button className="btn btn-primary" onClick={calculateOdds}>
              Calcular
            </button>
            <button className="btn btn-secondary" onClick={resetForm}>
              Limpar
            </button>
          </div>
        </div>

        {results && (
          <div className="results-section">
            <h2 className="results-title">📊 Plano de Apostas</h2>

            {/* Aposta Principal */}
            <div className="bet-instruction primary">
              <div className="bet-header">
                <span className="bet-icon"></span>
                <h3>Aposta Principal (A Favor)</h3>
              </div>
              <div className="bet-details">
                <div className="bet-amount">
                  <span className="label">Aposte:</span>
                  <span className="value">R$ {results.stakePrincipal}</span>
                  <span className="odd-display">na odd {oddReferencia}</span>
                </div>
                <div className="bet-return">
                  <span className="label">Retorno se ganhar:</span>
                  <span className="value success">
                    R$ {results.returnIfRefWins}
                  </span>
                </div>
                <div className="bet-profit">
                  <span className="label">Lucro garantido:</span>
                  <span className="value success">
                    R$ {results.targetProfit}
                  </span>
                  <span className="percentage">
                    ({profitPercent}% sobre a banca total)
                  </span>
                </div>
              </div>
            </div>

            {/* Aposta de Cobertura */}
            <div className="bet-instruction secondary">
              <div className="bet-header">
                <span className="bet-icon">🛡️</span>
                <h3>Aposta de Cobertura (Contra)</h3>
              </div>
              <div className="bet-details">
                <div className="bet-amount">
                  <span className="label">Reserva:</span>
                  <span className="value">R$ {results.reserva}</span>
                  <span className="odd-display">para proteção</span>
                </div>
                <div className="bet-target-odd">
                  <div className="odd-highlight">
                    <span className="label">Odd Alvo (Contra):</span>
                    <span className="odd-value">{results.oddContra}</span>
                  </div>
                  <p className="odd-instruction">
                    Aguarde a odd chegar a <strong>{results.oddContra}</strong>{" "}
                    ou mais para apostar os R$ {results.reserva}
                  </p>
                </div>
                <div className="bet-return">
                  <span className="label">Retorno se ganhar:</span>
                  <span className="value success">
                    R$ {results.returnIfContraWins}
                  </span>
                </div>
                <div className="bet-profit">
                  <span className="label">Lucro garantido:</span>
                  <span className="value success">
                    R$ {results.targetProfit}
                  </span>
                  <span className="percentage">
                    ({profitPercent}% sobre a banca total)
                  </span>
                </div>
              </div>
            </div>

            {/* Cálculo Explicado */}
            <div className="calculation-explanation">
              <h4>📐 Como chegamos na odd {results.oddContra}?</h4>
              <p className="formula">Odd Alvo = Retorno Desejado ÷ Reserva</p>
              <p className="formula-calc">
                {results.oddContra} = R$ {results.returnIfContraWins} ÷ R${" "}
                {results.contraStake}
              </p>
            </div>

            {/* Resumo Final */}
            <div className="info-box">
              <p>
                <strong>🎯 Estratégia:</strong> Aposte{" "}
                <strong>R$ {results.stakePrincipal}</strong> na odd{" "}
                <strong>{oddReferencia}</strong> AGORA. Depois, aguarde a odd
                contra chegar a <strong>{results.oddContra}</strong> ou mais
                para apostar os <strong>R$ {results.reserva}</strong> restantes
                e garantir <strong>R$ {results.targetProfit}</strong>
                de lucro em qualquer resultado!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
