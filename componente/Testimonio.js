import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function Testimonio({ nombre, pais, cargo, empresa, foto, testimonio }) {
  return (
    <View style={styles.card}>
      {/* View izquierda con imagen */}
      <View style={styles.left}>
        <Image source={foto} style={styles.photo} />
      </View>

      {/* View derecha con texto */}
      <View style={styles.right}>
        <Text style={styles.nombre}>
          <Text style={styles.nombreFuerte}>{nombre}</Text> en {pais}
        </Text>
        <Text style={styles.cargo}>
          {cargo} en <Text style={styles.empresa}>{empresa}</Text>
        </Text>
        <Text style={styles.testimonio}>"{testimonio}"</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: "row",
    minHeight: 250,
    backgroundColor: "#fff",
    marginBottom: 12,
    // Sombras generadas con https://ethercreative.github.io/react-native-shadow-generator/
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  left: {
    flex: 1,
    alignSelf: "center",
  },
  photo: {
    height: 250,
    width: "100%",
    resizeMode: "cover",
  },
  right: {
    flex: 2,
    alignSelf: "center",
    paddingLeft: 12,
  },
  nombre: {
    fontSize: 16,
    marginBottom: 4,
  },
  nombreFuerte: {
    fontWeight: "700",
    fontSize: 16,
  },
  cargo: {
    fontSize: 14,
    marginBottom: 8,
    color: "#333",
  },
  empresa: {
    fontWeight: "700",
  },
  testimonio: {
    fontSize: 14,
    lineHeight: 20,
    color: "#444",
    textAlign: "justify",
  },
});