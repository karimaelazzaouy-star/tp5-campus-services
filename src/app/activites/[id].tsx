import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ACTIVITES, type Activite } from "../../data/activites";

export default function Accueil() {
  const NbrActivite = ACTIVITES.length;
  const ActvitesComplete = ACTIVITES.filter(
    (a: Activite) => a.restantes === 0,
  ).length;
  const TotaleRestantes = ACTIVITES.reduce(
    (total: number, a: Activite) => total + a.restantes,
    0,
  );
  return (
    <View style={styles.page}>
      <Text style={styles.titre}>Campus Services</Text>
      <Text style={styles.sousTitre}>Bienvenue sur le campus</Text>

      <Text style={styles.texte}> Nombre d'activités: {NbrActivite}</Text>

      <Text style={styles.texte}>Activités complètes: {ActvitesComplete}</Text>

      <Text style={styles.texte}>
        Total places restantes: {TotaleRestantes}
      </Text>

      <Link href="/(tabs)/activite" asChild>
        <Pressable style={styles.bouton}>
          <Text style={styles.boutonTexte}>Toutes les activités →</Text>
        </Pressable>
      </Link>

      <Link href="/(tabs)/activite?filtre=disponibles" asChild>
        <Pressable style={styles.bouton}>
          <Text style={styles.boutonTexte}>Ateliers disponibles →</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 26, justifyContent: "center", gap: 19 },
  titre: { fontSize: 24, fontWeight: "bold", color: "#022c70" },
  sousTitre: { fontSize: 16, color: "#666", textAlign: "center", marginTop: 5 },
  texte: { fontSize: 16, color: "#3d3e3f" },
  bouton: { backgroundColor: "#054ac0", padding: 17, borderRadius: 13 },
  boutonTexte: { color: "#f1e9e9", textAlign: "center", fontWeight: "bold" },
});
