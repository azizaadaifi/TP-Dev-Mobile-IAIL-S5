
import { View, Text } from "react-native";
import { Activite } from "../data/activites";

type Props = {
  activite: Activite;
  categorie: string;
};
export default function CarteActivite({ activite }: Props) {
  return (
    <View>
      <Text>{activite.nom}</Text>
      <Text>{activite.categorie}</Text>
      <Text>{activite.restantes} places restantes</Text>
      <Text>
        {activite.restantes === 0 ? "Complet" : "Disponible"}
      </Text>
    </View>
  );
}