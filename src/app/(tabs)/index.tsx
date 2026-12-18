import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { activites } from "../../data/activites";

export default function Accueil() {
  const nbActivites = activites.length;
  const nbCompletes = activites.filter((item) => item.restantes === 0).length;
  const totalRestantes = activites.reduce(
    (somme, item) => somme + item.restantes,
    0,
  );

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>CampusActivités</Text>
      <Text style={styles.texte}>Nombre d’activités : {nbActivites}</Text>
      <Text style={styles.texte}>Activités complètes : {nbCompletes}</Text>
      <Text style={styles.texte}>Places restantes : {totalRestantes}</Text>

      <Link href="/activites" asChild>
        <Pressable style={styles.bouton}>
          <Text style={styles.boutonTexte}>Toutes les activités</Text>
        </Pressable>
      </Link>

      <Link
        href={{
          pathname: "/activites",
          params: { categorie: "atelier", disponibles: "1" },
        }}
        asChild
      >
        <Pressable style={styles.bouton}>
          <Text style={styles.boutonTexte}>Ateliers disponibles</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    gap: 14,
    backgroundColor: "#fff",
  },
  titre: { fontSize: 23, fontWeight: "bold", color: "#00235C" },
  texte: { fontSize: 16, color: "#4C5360" },
  bouton: { backgroundColor: "#003796", padding: 15, borderRadius: 12 },
  boutonTexte: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});
