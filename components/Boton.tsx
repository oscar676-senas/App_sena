import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

type BotonProps = {
  titulo: string;
  onPress: () => void;
};

export default function Boton({ titulo, onPress }: BotonProps) {
  return (
    <TouchableOpacity style={styles.boton} onPress={onPress} activeOpacity={0.75}>
      <Text style={styles.texto}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: {
    backgroundColor: "#2563EB",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  texto: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});