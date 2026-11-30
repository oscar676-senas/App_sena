import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Boton from "./Boton";

type TarjetaPadreProps = {
  nombreProducto?: string;
  precioUnitario?: number;
};

export default function TarjetaPadre({
  nombreProducto = "Productos unitarios",
  precioUnitario = 15000,
}: TarjetaPadreProps) {
  const [cantidad, setCantidad] = useState<number>(1);

  const incrementar = () => setCantidad((prev) => prev + 1);
  const decrementar = () => setCantidad((prev) => (prev > 0 ? prev - 1 : 0));

  const valorTotal = cantidad * precioUnitario;
  const precioFormateado = precioUnitario.toLocaleString("es-CO");
  const totalFormateado = valorTotal.toLocaleString("es-CO");

  return (
    <View style={styles.contenedorPrincipal}>
      <Text style={styles.titulo}>App Sena</Text>

      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>{nombreProducto}</Text>
        <Text style={styles.precioRef}>
          $ {precioFormateado} COP
        </Text>

        <View style={styles.filaControles}>
          <Boton titulo="-" onPress={decrementar} />
          <Text style={styles.cantidad}>{cantidad}</Text>
          <Boton titulo="+" onPress={incrementar} />
        </View>
      </View>

      <View style={styles.resumenCard}>
        <Text style={styles.resumenTitulo}>Resumen del Pedido</Text>
        <Text style={styles.resumenTexto}>Cantidad total: {cantidad}</Text>
        <Text style={styles.total}>
          Total a pagar: $ {totalFormateado} COP
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedorPrincipal: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#F3F4F6",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
    textAlign: "center",
    marginBottom: 20,
  },
  tarjeta: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 24,
    alignItems: "center",
    elevation: 3,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1F2937",
    textAlign: "center",
    marginBottom: 6,
  },
  precioRef: {
    fontSize: 16,
    color: "#6B7280",
    marginVertical: 10,
  },
  filaControles: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 15,
    backgroundColor: "transparent",
  },
  cantidad: {
    fontSize: 18,
    color: "#111827",
    marginHorizontal: 10,
  },
  resumenCard: {
    width: "100%",
    maxWidth: 360,
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    borderStyle: "dashed",
    borderWidth: 1,
    borderColor: "#2e7d32",
    gap: 6,
  },
  resumenTitulo: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  resumenTexto: {
    fontSize: 16,
    color: "#111827",
  },
  total: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#059669",
  },
});