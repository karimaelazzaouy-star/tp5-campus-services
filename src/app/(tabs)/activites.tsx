import { useLocalSearchParams } from "expo-router";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { CarteActivite } from "../../components/CarteActivite";
import { activites } from "../../data/activites";

function getCategorie(nom: string): string {
  const debut = nom.toLowerCase();
  if (debut.startsWith("atelier") || debut.startsWith("ux")) return "atelier";
  if (debut.startsWith("conférence")) return "conference";
  if (debut.startsWith("visite")) return "visite";
  if (debut.startsWith("forum")) return "forum";
  return "autre";
}

export default function ActivitesScreen() {
  const { categorie, disponibles } = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  const liste = [...activites].filter((item) => {
    const okCategorie = categorie
      ? getCategorie(item.activité) === categorie
      : true;
    const okDispo = disponibles === "1" ? item.restantes > 0 : true;
    return okCategorie && okDispo;
  });

  return (
    <View style={styles.container}>
      <FlatList
        data={liste}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CarteActivite item={item} />}
        ListEmptyComponent={<Text>Aucune activité trouvée.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
