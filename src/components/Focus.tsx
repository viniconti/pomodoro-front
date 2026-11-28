"use client";

import { AlarmClockCheck, Check, Minus, Plus, Settings2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { FaPause, FaPlay } from "react-icons/fa";

const MINUTOS_MINIMOS = 1;
const MINUTOS_MAXIMOS = 180;

interface FocusProps {
  modo: string;
  minutes: number;
  seconds: number;
  isRunning: boolean;
  focusMinutes: number;
  alternarTimer: () => void;
  trocarModo: (novoModo: string, minutos: number) => void;
  onConfigurarFoco: (minutos: number) => void;
}

export default function Focus({
  modo,
  minutes,
  seconds,
  isRunning,
  focusMinutes,
  alternarTimer,
  trocarModo,
  onConfigurarFoco,
}: FocusProps) {
  const [configAberta, setConfigAberta] = useState(false);
  const [minutosConfig, setMinutosConfig] = useState(String(focusMinutes));

  function selecionarModo(novoModo: string, minutos: number) {
    setConfigAberta(false);
    trocarModo(novoModo, minutos);
  }

  function alternarConfiguracao() {
    if (configAberta) {
      setConfigAberta(false);
      return;
    }

    setMinutosConfig(String(focusMinutes));
    setConfigAberta(true);
  }

  function ajustarMinutos(delta: number) {
    const atual = Number(minutosConfig) || focusMinutes;
    const proximo = Math.min(
      MINUTOS_MAXIMOS,
      Math.max(MINUTOS_MINIMOS, atual + delta),
    );

    setMinutosConfig(String(proximo));
  }

  function aplicarConfiguracao(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const valor = Number(minutosConfig);

    if (!Number.isFinite(valor)) {
      return;
    }

    const minutos = Math.min(
      MINUTOS_MAXIMOS,
      Math.max(MINUTOS_MINIMOS, Math.round(valor)),
    );

    onConfigurarFoco(minutos);
    setConfigAberta(false);
  }

  const configuracaoVisivel = modo === "pomodoro";

  return (
    <section id="foco" className="foco-home-container">
      <div className="pomodoro-foco">
        <div
          className={`opcao-foco ${modo === "pomodoro" ? "ativo" : ""}`}
          onClick={() => selecionarModo("pomodoro", focusMinutes)}
        >
          <h3 className="foco-pomodoro-home">Pomodoro</h3>
        </div>

        <div
          className={`opcao-foco ${modo === "short-break" ? "ativo" : ""}`}
          onClick={() => selecionarModo("short-break", 5)}
        >
          <h3 className="short-break-pomodoro-home">Short break</h3>
        </div>

        <div
          className={`opcao-foco ${modo === "long-break" ? "ativo" : ""}`}
          onClick={() => selecionarModo("long-break", 15)}
        >
          <h3 className="long-break-pomodoro-home">Long break</h3>
        </div>
      </div>

      <div className="timer-config-home">
        <div className="hora-de-focar">
          <AlarmClockCheck size={44} strokeWidth={1} color="#FF6200" />
          <h3>Hora de focar</h3>
        </div>

        <div className="timer">
          <span>{String(minutes).padStart(2, "0")}</span>

          <span>:</span>

          <span>{String(seconds).padStart(2, "0")}</span>
        </div>

        <button
          type="button"
          onClick={alternarTimer}
          className="button-timer"
          aria-label={isRunning ? "Pausar timer" : "Iniciar timer"}
        >
          {isRunning ? <FaPause size={24} /> : <FaPlay size={24} />}
          <h3>{isRunning ? "Pausar" : "Iniciar"}</h3>
        </button>

        {configuracaoVisivel && (
          <div className="config-wrapper">
            <button
              type="button"
              className="config-timer-home"
              onClick={alternarConfiguracao}
              aria-expanded={configAberta}
              aria-controls="config-ciclo-panel"
            >
              <Settings2 size={41} strokeWidth={1} />
              <h3>Configurar ciclo</h3>
            </button>

            {configAberta && (
              <form
                id="config-ciclo-panel"
                className="config-ciclo-panel"
                onSubmit={aplicarConfiguracao}
              >
                <label htmlFor="config-minutos">Tempo de foco</label>

                <div className="config-ciclo-controle">
                  <button
                    type="button"
                    onClick={() => ajustarMinutos(-1)}
                    aria-label="Diminuir tempo de foco"
                  >
                    <Minus size={16} />
                  </button>

                  <input
                    id="config-minutos"
                    type="number"
                    inputMode="numeric"
                    min={MINUTOS_MINIMOS}
                    max={MINUTOS_MAXIMOS}
                    value={minutosConfig}
                    onChange={(event) => setMinutosConfig(event.target.value)}
                  />

                  <span>min</span>

                  <button
                    type="button"
                    onClick={() => ajustarMinutos(1)}
                    aria-label="Aumentar tempo de foco"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <span className="config-ciclo-dica">
                  Ao aplicar, o timer reinicia.
                </span>

                <button type="submit" className="config-ciclo-aplicar">
                  <Check size={16} />
                  Aplicar
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
