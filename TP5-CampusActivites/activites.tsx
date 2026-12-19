
import { View, FlatList, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { activites } from "../../data/activites";
import CarteActivite from "../../components/CarteActivite";

export default function Activites() {

  const { categorie, disponibles } = useLocalSearchParams();

  let liste = [...activites];

  if (categorie) {
    liste = liste.filter(
      (a) => a.categorie === categorie
    );
  }

  if (disponibles === "1") {
    liste = liste.filter(
      (a) => a.restantes > 0
    );
  }

  return (
    <View style={{ padding: 15 }}>
      <FlatList
        data={liste}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarteActivite activite={item} />
        )}
        ListEmptyComponent={
          <Text>Aucune activité trouvée</Text>
        }
      />
    </View>
  );
}