import React, { useState } from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";

const PRECIO_UNITARIO = 18000;

export default function Index() {
  const [cantidad, setCantidad] = useState<number>(1);

  const incrementar = () => {
    setCantidad((prev) => prev + 1);
  };

  const decrementar = () => {
    setCantidad((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const totalPagar = cantidad * PRECIO_UNITARIO;

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.titulo}>
        App Sena
      </ThemedText>

      <ThemedView style={styles.card}>
        <ThemedText type="subtitle">Hamburguesa Especial</ThemedText>
        <ThemedText style={styles.precio}>
          $ {PRECIO_UNITARIO} COP
        </ThemedText>

        <ThemedView style={styles.controles}>
          <TouchableOpacity style={styles.boton} onPress={decrementar}>
            <ThemedText style={styles.textoBoton}>-</ThemedText>
          </TouchableOpacity>

          <ThemedText style={styles.cantidadTexto}>{cantidad}</ThemedText>

          <TouchableOpacity style={styles.boton} onPress={incrementar}>
            <ThemedText style={styles.textoBoton}>+</ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </ThemedView>

      <ThemedView style={styles.resumenCard}>
        <ThemedText type="defaultSemiBold">Resumen del Pedido</ThemedText>
        <ThemedText>Cantidad total: {cantidad}</ThemedText>
        <ThemedText>Total a pagar: $ {totalPagar} COP</ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    padding: 20,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
  },
  precio: {
    fontSize: 16,
    opacity: 0.7,
    marginVertical: 10,
  },
  controles: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    backgroundColor: "transparent",
  },
  boton: {
    backgroundColor: "#2e7d32",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  textoBoton: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  cantidadTexto: {
    fontSize: 18,
    marginHorizontal: 10,
  },
  resumenCard: {
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    width: "100%",
    borderStyle: "dashed",
    borderWidth: 1,
    borderColor: "#2e7d32",
    gap: 6,
  },
});