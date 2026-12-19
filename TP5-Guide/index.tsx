
import { View, Text, Button } from "react-native";
import { Link } from "expo-router";
import { activites } from "../../data/activites";

export default function Accueil() {

  const total = activites.length;

  const completes = activites.filter(
    (a) => a.restantes === 0
  ).length;

  const disponibles = activites.filter(
    (a) => a.restantes > 0
  ).length;

  const places = activites.reduce(
    (somme, a) => somme + a.restantes, 0
  );

  return (
    <View style={{ padding: 20, gap: 15 }}>
      <Text>CampusActivités</Text>

      <Text>Nombre d'activités : {total}</Text>
      <Text>Activités complètes : {completes}</Text>
      <Text>Activités disponibles : {disponibles}</Text>
      <Text>Places restantes : {places}</Text>

      <Link href="/(tabs)/activites" asChild>
        <Button title="Toutes les activités" />
      </Link>

      <Link
        href={{
          pathname: "/(tabs)/activites",
          params: { categorie: "atelier", disponibles: "1" }
        }}
        asChild
      >
        <Button title="Ateliers disponibles" />
      </Link>
    </View>
  );
}