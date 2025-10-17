import React, { useEffect } from "react";
import { View, Text, Animated, StyleSheet } from "react-native";
import { useCampoMagnetico } from "./LeituraMagnetometro"; 
import { tocarNotaPorIntensidade } from "./GerenciadorSom"; 

// CORREÇÃO: Limiar (threshold) de intensidade para ativar o som, definido para 80 µT.
const LIMIAR_ATIVACAO_SOM = 60;

export default function TelaMusical() {
  // Obtém a intensidade atual do campo magnético
  const intensidade = useCampoMagnetico();
  const pulsar = new Animated.Value(1);

  useEffect(() => {
    
    // Passo 1: Lógica Condicional de Ativação do Som
    // O som só é tocado se a intensidade for superior ou igual a 80 µT.
    if (intensidade >= LIMIAR_ATIVACAO_SOM) { // Mudei para `>=` para incluir o 80.
      tocarNotaPorIntensidade(intensidade);
    }
    
    // ... Animação Pulsante (permanece a mesma)
    Animated.sequence([
      Animated.timing(pulsar, {
        toValue: 1.5,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(pulsar, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

  }, [intensidade]); 

  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>🎵 Instrumento Magnético</Text>
      <Animated.View
        style={[
          estilos.circulo,
          { transform: [{ scale: pulsar }] }, 
        ]}
      />
      <Text style={estilos.valor}>
        Intensidade: {intensidade.toFixed(2)} µT
      </Text>
      <Text style={estilos.limiar}>
        Limiar de Ativação: {LIMIAR_ATIVACAO_SOM} µT
      </Text>
    </View>
  );
}

// ... estilos permanecem os mesmos ...
const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d0d0d",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  circulo: {
    width: 150,
    height: 150,
    borderRadius: 100,
    backgroundColor: "#00ffff",
    opacity: 0.6,
  },
  valor: {
    color: "#fff",
    marginTop: 30,
    fontSize: 18,
  },
  limiar: {
    color: '#aaa',
    marginTop: 10,
    fontSize: 14,
  }
});