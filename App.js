import React from "react";
import { SafeAreaView, View, Text, ScrollView, StyleSheet, StatusBar, Image } from "react-native";
import Testimonio from "./componente/Testimonio";

// Imágenes en la carpeta 'imagen/'
import logo from "./imagen/logo.png"; // Logo con texto "freeCodeCamp (🔥)" y fondo transparente
import shawn from "./imagen/shawn.png";
import sarah from "./imagen/sarah.png";
import emma from "./imagen/emma.png";

const TESTIMONIOS = [
  {
    nombre: "Shawn Wang",
    pais: "Singapur",
    cargo: "Ingeniero de Software",
    empresa: "Amazon",
    foto: shawn,
    testimonio:
      "Da miedo cambiar de carrera. Solo gané la confianza de que podía programar trabajando a través de los cientos de horas de lecciones gratuitas en freeCodeCamp. Dentro de un año tuve un trabajo de seis cifras como ingeniero de software.",
  },
  {
    nombre: "Sarah Chima",
    pais: "Nigeria",
    cargo: "Ingeniera de Software",
    empresa: "ChatDesk",
    foto: sarah,
    testimonio:
      "FreeCodeCamp fue la puerta de entrada a mi carrera como desarrollador de software. El plan de estudios bien estructurado llevó mis conocimientos de programación de un nivel de principiante total a un nivel muy seguro.",
  },
  {
    nombre: "Emma Bostian",
    pais: "Suecia",
    cargo: "Ingeniera de Software",
    empresa: "Spotify",
    foto: emma,
    testimonio:
      "Siempre he tenido problemas para aprender JavaScript. He tomado muchos cursos, pero el curso de freeCodeCamp fue el que me ayudó. Estudiar JavaScript, así como estructuras de datos y algoritmos en freeCodeCamp me dio las habilidades y la confianza que necesitaba para conseguir el trabajo de mis sueños como ingeniero de software en Spotify.",
  },
];

export default function App() {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" />

      <View style={styles.container}>
        {/* Logo con fondo oscuro */}
        <View style={styles.logoContainer}>
          <Image source={logo} style={styles.logo} />
        </View>

        {/* Título */}
        <Text style={styles.titulo}>
          Esto es lo que dicen nuestros alumnos sobre FreeCodeCamp:
        </Text>

        {/* ScrollView con testimonios */}
        <ScrollView style={styles.scroll}>
          {TESTIMONIOS.map((t) => (
            <Testimonio key={t.nombre} {...t} />
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f4f4f5" },
  container: { flex: 1, alignItems: "center", paddingHorizontal: 12 },
  logoContainer: {
    width: "100%",
    height: 80,
    backgroundColor: "#0a0a23", // Fondo oscuro como en la guía
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    height: 80,
    width: "100%",
    resizeMode: "contain", // Asegura que el texto del logo se vea bien
  },
  titulo: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 12,
  },
  scroll: { width: "100%" },
});