import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { ThemedText } from "../src/components/themed-text";
import { ThemedView } from "../src/components/themed-view";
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
    <ThemedView type="backgroundElement" style={styles.contenedorPrincipal}>
      <ThemedText type="title" style={styles.titulo}>
        App Sena
      </ThemedText>

      <ThemedView style={styles.tarjeta}>
        <ThemedText type="defaultSemiBold" style={styles.subtitulo}>
          {nombreProducto}
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.precioRef}>
          $ {precioFormateado} COP
        </ThemedText>

        <View style={styles.filaControles}>
          <Boton
            titulo="-"
            accessibilityLabel="Disminuir cantidad"
            onPress={decrementar}
          />
          <ThemedText
            accessibilityLabel={`Cantidad: ${cantidad}`}
            style={styles.cantidad}
          >
            {cantidad}
          </ThemedText>
          <Boton
            titulo="+"
            accessibilityLabel="Aumentar cantidad"
            onPress={incrementar}
          />
        </View>
      </ThemedView>

      <ThemedView type="backgroundElement" style={styles.resumenCard}>
        <ThemedText type="defaultSemiBold" style={styles.resumenTitulo}>
          Resumen del Pedido
        </ThemedText>
        <ThemedText style={styles.resumenTexto}>
          Cantidad total: {cantidad}
        </ThemedText>
        <ThemedText
          type="defaultSemiBold"
          themeColor="accent"
          style={styles.total}
        >
          Total a pagar: $ {totalFormateado} COP
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  contenedorPrincipal: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  tarjeta: {
    width: "100%",
    maxWidth: 360,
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
    textAlign: "center",
    marginBottom: 6,
  },
  precioRef: {
    fontSize: 16,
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
  },
  resumenTexto: {
    fontSize: 16,
  },
  total: {
    fontSize: 16,
    fontWeight: "bold",
  },
});