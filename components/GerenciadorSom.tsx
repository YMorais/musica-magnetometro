import { Audio } from "expo-av";

// Documentação: Caminhos para os arquivos de áudio (Notas musicais)
// Certifique-se de que estes arquivos (.mp3) estão localizados no diretório '../assets/sounds/'.
const notas = [
  require("../assets/sounds/do.mp3"),
  require("../assets/sounds/re.mp3"),
  require("../assets/sounds/mi.mp3"),
  require("../assets/sounds/fa.mp3"),
  require("../assets/sounds/sol.mp3"),
  require("../assets/sounds/la.mp3"),
  require("../assets/sounds/si.mp3"),
];

/**
 * Toca uma nota musical com base num valor de intensidade.
 * A nota tocada é determinada mapeando a intensidade para um dos 7 arquivos de som.
 * @param intensidade O valor numérico (campo magnético) usado para selecionar a nota.
 */
export async function tocarNotaPorIntensidade(intensidade: number) {
  try {
    // Passo 1: Configuração do Modo de Áudio
    // Permite que o áudio seja reproduzido mesmo se o dispositivo estiver no modo silencioso (iOS).
    await Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: false,
    });

    // Passo 2: Mapeamento da Intensidade para o Índice da Nota
    // Divide a intensidade por 15 e limita o resultado ao índice máximo (6)
    // para selecionar a nota correta no array 'notas'.
    const indice = Math.min(6, Math.floor(intensidade / 15));

    // Passo 3: Criação e Reprodução do Som
    const { sound } = await Audio.Sound.createAsync(notas[indice]);
    await sound.playAsync();

    // Passo 4: Descarregamento do Som Após a Reprodução (Correção do Erro)
    // Obtém o status do som para determinar a duração.
    const status = await sound.getStatusAsync();

    // Lógica de Correção: Verifica se o som está carregado (isLoaded: true) 
    // e se a duração (durationMillis) está preenchida. Se não estiver, 
    // utiliza 300ms como valor de segurança (fallback).
    const duracao = 
      status.isLoaded && status.durationMillis !== null 
        ? status.durationMillis 
        : 300; 
        
    // Agenda o descarregamento do recurso de áudio após a sua duração.
    setTimeout(() => {
      sound.unloadAsync();
    }, duracao);

  } catch (erro) {
    console.log("Erro ao tocar nota:", erro);
  }
}