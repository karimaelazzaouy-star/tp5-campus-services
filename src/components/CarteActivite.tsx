import { Link } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";
import type { Activite } from "../data/activites";

type Props = { activite: Activite };

function getCategorie(nom: string): string {
  const texte = nom.toLowerCase();
  if (texte.includes("atelier") || texte.includes("ux")) return "atelier";
  if (texte.includes("conférence")) return "conference";
  if (texte.includes("visite")) return "visite";
  if (texte.includes("forum")) return "forum";
  return "autre";
}

export function CarteActivite({ activite }: Props) {
  const statut =
    activite.restantes === 0
      ? "Complet"
      : `${activite.restantes} places restantes`;

  return (
    <Link
      href={{ pathname: "/activites/[id]", params: { id: activite.id } }}
      asChild
    >
      <Pressable style={styles.carte}>
        <Text style={styles.nom}>{activite.activité}</Text>
        <Text style={styles.texte}>
          Catégorie : {getCategorie(activite.activité)}
        </Text>
        <Text style={styles.texte}>
          Places restantes : {activite.restantes}
        </Text>
        <Text style={styles.action}>{statut}</Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  carte: {
    backgroundColor: "#F2F7FD",
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#BED1EB",
  },
  nom: { fontSize: 18, fontWeight: "bold", color: "#00235C" },
  texte: { fontSize: 15, color: "#4C5360", marginTop: 5 },
  action: { fontSize: 14, color: "#003796", marginTop: 9, fontWeight: "bold" },
});
