import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Boton from "./Boton";

type TarjetaPadreProps = {
  precioUnitario?: number;
};

export default function TarjetaPadre({ precioUnitario = 15000 }: TarjetaPadreProps) {
  const [cantidad, setCantidad] = useState<number>(1);

  const incrementar = () => setCantidad((prev) => prev + 1);
  const decrementar = () => setCantidad((prev) => (prev > 0 ? prev - 1 : 0));

  const valorTotal = cantidad * precioUnitario;

  return (
    <View style={styles.contenedorPrincipal}>
      <Text style={styles.titulo}>App Sena</Text>

      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>Productos unitarios</Text>
        <Text style={styles.precioRef}>
          Valor unitario: ${precioUnitario.toLocaleString("es-CO")}
        </Text>

        <View style={styles.filaControles}>
          <Boton titulo="-" onPress={decrementar} />
          <Text style={styles.cantidad}>{cantidad}</Text>
          <Boton titulo="+" onPress={incrementar} />
        </View>

        <Text style={styles.total}>
          Valor total: ${valorTotal.toLocaleString("es-CO")}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedorPrincipal: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    paddingTop: 80,
    paddingHorizontal: 20,
    backgroundColor: "#F3F4F6",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
    textAlign: "center",
    marginBottom: 32,
  },
  tarjeta: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 24,
    alignItems: "center",
    elevation: 3,
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1F2937",
    textAlign: "center",
    marginBottom: 6,
  },
  precioRef: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 20,
  },
  filaControles: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "75%",
    marginBottom: 24,
  },
  cantidad: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
    marginHorizontal: 16,
  },
  total: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#059669",
    textAlign: "center",
  },
});