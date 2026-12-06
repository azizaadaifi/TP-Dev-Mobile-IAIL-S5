import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  ScrollView,
} from 'react-native';
type Categorie = 'Cours' | 'Transport' | 'Vie';
type Depense = {
  id: number;
  libelle: string;
  montant: number;
  categorie: Categorie;
  validee: boolean;
};
const donneesInitiales: Depense[] = [
  { id: 1, libelle: 'Cahier', montant: 35, categorie: 'Cours', validee: true },
  { id: 2, libelle: 'Transport', montant: 20, categorie: 'Transport', validee: false },
  { id: 3, libelle: 'Livre', montant: 120, categorie: 'Cours', validee: true },
  { id: 4, libelle: 'Café', montant: 15, categorie: 'Vie', validee: false },
];
export default function App() {
  const [depenses, setDepenses] = useState<Depense[]>(donneesInitiales);
  const [libelle, setLibelle] = useState('');
  const [montant, setMontant] = useState('');
  const [categorie, setCategorie] = useState<Categorie>('Cours');
  const [message, setMessage] = useState('');
  const [editionId, setEditionId] = useState<number | null>(null);
  const [filtre, setFiltre] = useState<'Toutes' | 'En attente'>('Toutes');
  const [prochainId, setProchainId] = useState(5);
  const total = depenses.reduce((s, d) => s + d.montant, 0);
  const totalValide = depenses
    .filter(d => d.validee)
    .reduce((s, d) => s + d.montant, 0);
  const totalAttente = depenses
    .filter(d => !d.validee)
    .reduce((s, d) => s + d.montant, 0);
  const reste = 200 - total;
  const enregistrer = () => {
    const nom = libelle.trim();
    const valeur = montant.trim().replace(',', '.');
    const nombre = Number(valeur);
    if (nom.length === 0) {
      setMessage('Veuillez saisir un libellé.');
      return;
    }
    if (valeur === '' || !Number.isFinite(nombre) || nombre <= 0) {
      setMessage('Veuillez saisir un montant valide.');
      return;
    }
    if (!/^\d+(\.\d{1,2})?$/.test(valeur)) {
      setMessage('Maximum deux chiffres après la virgule.');
      return;
    }
    if (editionId !== null) {
      setDepenses(
        depenses.map(d =>
          d.id === editionId
            ? { ...d, libelle: nom, montant: nombre, categorie }
            : d
        )
      );
    } else {
      const nouvelleDepense: Depense = {
        id: prochainId,
        libelle: nom,
        montant: nombre,
        categorie,
        validee: false,
      };
      setDepenses([...depenses, nouvelleDepense]);
      setProchainId(prochainId + 1);
    }
    annuler();
  };
  const annuler = () => {
    setLibelle('');
    setMontant('');
    setCategorie('Cours');
    setEditionId(null);
    setMessage('');
  };
  const modifier = (depense: Depense) => {
    setLibelle(depense.libelle);
    setMontant(String(depense.montant));
    setCategorie(depense.categorie);
    setEditionId(depense.id);
    setMessage('');
  };
  const changerStatut = (id: number) => {
    setDepenses(
      depenses.map(d =>
        d.id === id ? { ...d, validee: !d.validee } : d
      )
    );
  };
  const supprimer = (id: number) => {
    setDepenses(depenses.filter(d => d.id !== id));
    if (editionId === id) {
      annuler();
    }
  };
  const depensesVisibles = depenses.filter(d =>
    filtre === 'Toutes' || !d.validee
  );
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titre}>CampusBudget</Text>
      <Text style={styles.sousTitre}>Mes dépenses étudiantes</Text>
      <View style={styles.statistiques}>
        <Text style={styles.stat}>Nombre : {depenses.length}</Text>
        <Text style={styles.stat}>Total : {total.toFixed(2)} MAD</Text>
        <Text style={styles.stat}>Validé : {totalValide.toFixed(2)} MAD</Text>
        <Text style={styles.stat}>En attente : {totalAttente.toFixed(2)} MAD</Text>
        <Text style={styles.budget}>
          {reste >= 0
            ? `Budget restant : ${reste.toFixed(2)} MAD`
            : `Budget dépassé de ${Math.abs(reste).toFixed(2)} MAD`}
        </Text>
      </View>
      <View style={styles.formulaire}>
        <Text style={styles.titreForm}>
          {editionId !== null ? 'Modifier une dépense' : 'Nouvelle dépense'}
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Libellé"
          value={libelle}
          onChangeText={setLibelle}
        />
        <TextInput
          style={styles.input}
          placeholder="Montant en MAD"
          value={montant}
          onChangeText={setMontant}
          keyboardType="decimal-pad"
        />
        <Text style={styles.label}>Catégorie :</Text>
        <View style={styles.ligne}>
          {(['Cours', 'Transport', 'Vie'] as Categorie[]).map(c => (
            <Pressable
              key={c}
              style={[
                styles.btnCategorie,
                categorie === c && styles.categorieActive,
              ]}
              onPress={() => setCategorie(c)}
            >
              <Text style={styles.texteBouton}>{c}</Text>
            </Pressable>
          ))}
        </View>
        {message !== '' && (
          <Text style={styles.erreur}>{message}</Text>
        )}

        <Pressable style={styles.btnPrincipal} onPress={enregistrer}>
          <Text style={styles.texteBlanc}>
            {editionId !== null ? 'Enregistrer' : 'Ajouter'}
          </Text>
        </Pressable>

        {editionId !== null && (
          <Pressable style={styles.btnAnnuler} onPress={annuler}>
            <Text style={styles.texteBlanc}>Annuler</Text>
          </Pressable>
        )}
      </View>

      <Text style={styles.titreListe}>Mes dépenses</Text>

      <View style={styles.ligne}>
        <Pressable
          style={[styles.btnFiltre, filtre === 'Toutes' && styles.filtreActif]}
          onPress={() => setFiltre('Toutes')}
        >
          <Text style={styles.texteBouton}>Toutes</Text>
        </Pressable>

        <Pressable
          style={[
            styles.btnFiltre,
            filtre === 'En attente' && styles.filtreActif,
          ]}
          onPress={() => setFiltre('En attente')}
        >
          <Text style={styles.texteBouton}>En attente</Text>
        </Pressable>
      </View>

      <FlatList
        data={depensesVisibles}
        scrollEnabled={false}
        keyExtractor={item => item.id.toString()}
        ListEmptyComponent={
          <Text style={styles.vide}>Aucune dépense à afficher.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.carte}>
            <Text style={styles.nom}>{item.libelle}</Text>
            <Text style={styles.montant}>
              {item.montant.toFixed(2)} MAD
            </Text>

            <Text style={styles.info}>
              {item.categorie} | {item.validee ? 'Validée' : 'En attente'}
            </Text>

            <View style={styles.ligneActions}>
              <Pressable
                style={styles.btnAction}
                onPress={() => changerStatut(item.id)}
              >
                <Text style={styles.texteBouton}>
                  {item.validee ? 'Attente' : 'Valider'}
                </Text>
              </Pressable>

              <Pressable
                style={styles.btnModifier}
                onPress={() => modifier(item)}
              >
                <Text style={styles.texteBlanc}>Modifier</Text>
              </Pressable>

              <Pressable
                style={styles.btnSupprimer}
                onPress={() => supprimer(item.id)}
              >
                <Text style={styles.texteBlanc}>Supprimer</Text>
              </Pressable>
            </View>
          </View>
        )}
      />

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1,backgroundColor: '#F3F4F6',padding: 18,},
  titre: {fontSize: 28,fontWeight: 'bold',color: '#2563EB',textAlign: 'center',marginTop: 35, },
  sousTitre: {textAlign: 'center',color: '#666',marginBottom: 20,},
  statistiques: {backgroundColor: '#FFFFFF',padding: 15,borderRadius: 12,marginBottom: 20,},
  stat: {fontSize: 15,marginBottom: 8,},
  budget: {fontSize: 16,fontWeight: 'bold',color: '#2563EB',marginTop: 5,},
  formulaire: {backgroundColor: '#FFFFFF',padding: 15,borderRadius: 12,marginBottom: 20,},
  titreForm: {fontSize: 19,fontWeight: 'bold',marginBottom: 12, },
  input: {borderWidth: 1,borderColor: '#D1D5DB',borderRadius: 8,padding: 12,marginBottom: 12,backgroundColor: '#FFFFFF',},
  label: {fontWeight: 'bold',marginBottom: 10,},
  ligne: {flexDirection: 'row',flexWrap: 'wrap',gap: 8,marginBottom: 12,},
  btnCategorie: { flex: 1,backgroundColor: '#E5E7EB',padding: 12,borderRadius: 8,alignItems: 'center',},
  categorieActive: {backgroundColor: '#93C5FD',},
  texteBouton: {fontSize: 12,fontWeight: 'bold',color: '#1F2937',},
  btnPrincipal: {backgroundColor: '#2563EB',padding: 13,borderRadius: 8,alignItems: 'center',},
  texteBlanc: {color: '#FFFFFF',fontWeight: 'bold',fontSize: 12, },
  btnAnnuler: {backgroundColor: '#6B7280',padding: 12,borderRadius: 8,alignItems: 'center',marginTop: 8, },
  erreur: {color: '#DC2626',marginBottom: 10,},
  titreListe: { fontSize: 20,fontWeight: 'bold',marginBottom: 12,},
  btnFiltre: {flex: 1,padding: 12,backgroundColor: '#E5E7EB',borderRadius: 8,alignItems: 'center',},
  filtreActif: {backgroundColor: '#93C5FD',},
  carte: {backgroundColor: '#FFFFFF',padding: 15,borderRadius: 12,marginBottom: 12,},
  nom: {fontSize: 17,fontWeight: 'bold',},
  montant: {fontSize: 16,color: '#2563EB',marginTop: 5,},
  info: {color: '#666',marginVertical: 8,},
  ligneActions: {flexDirection: 'row',flexWrap: 'wrap',gap: 6,},
  btnAction: {flex: 1,backgroundColor: '#D1D5DB',padding: 10,borderRadius: 7,alignItems: 'center', },
  btnModifier: {flex: 1, backgroundColor: '#2563EB',padding: 10,borderRadius: 7,alignItems: 'center',},
  btnSupprimer: {flex: 1, backgroundColor: '#DC2626',padding: 10,borderRadius: 7,alignItems: 'center',},
  vide: {textAlign: 'center',padding: 25,color: '#666', },
});
