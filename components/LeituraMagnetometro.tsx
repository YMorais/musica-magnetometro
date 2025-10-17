import { useState, useEffect } from "react";
import { Magnetometer } from "expo-sensors";

/**
 * Hook personalizado para ler e calcular a intensidade do campo magnético (em µT).
 * @returns A intensidade total do campo magnético.
 */
export function useCampoMagnetico() {
  // Estado para armazenar a intensidade atual do campo
  const [intensidade, setIntensidade] = useState(0);

  useEffect(() => {
    // Passo 1: Assina o listener do Magnetometer para receber atualizações de dados
    const inscricao = Magnetometer.addListener((dados) => {
      const { x, y, z } = dados;
      // Cálculo da intensidade total (Força = sqrt(x² + y² + z²))
      const forca = Math.sqrt(x * x + y * y + z * z);
      setIntensidade(forca);
    });

    // Passo 2: Define o novo intervalo de atualização (80ms)
    // Isso aumenta a frequência com que o componente TelaMusical recebe novos dados.
    Magnetometer.setUpdateInterval(80); 

    // Passo 3: Função de limpeza
    // Remove o listener quando o componente é desmontado para economizar recursos.
    return () => inscricao.remove();
  }, []); // Garante que o efeito é executado apenas na montagem

  return intensidade;
}