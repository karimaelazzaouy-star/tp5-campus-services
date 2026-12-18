import { StyleSheet, Text, View } from "react-native";

export default function Infos() {
  return (
    <View style={styles.page}>
      <Text style={styles.titre}>
        Faculté des Sciences Appliquées - Ouarzazate
      </Text>
      <Text style={styles.texte}>Module : IAIL S5</Text>
      <Text style={styles.note}>Les données sont locales.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 24, gap: 14, backgroundColor: "#fff" },
  titre: { fontSize: 21, fontWeight: "bold", color: "#00235C" },
  texte: { fontSize: 16, color: "#4C5360" },
  note: { marginTop: 10, color: "#003796" },
});
