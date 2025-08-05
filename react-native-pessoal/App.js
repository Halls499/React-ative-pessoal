import { Text, SafeAreaView, StyleSheet } from 'react-native';
import { Card } from 'react-native-paper';
import AssetExample from './components/AssetExample';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.paragraph}>
        Olá! Me chamo Raul, tenho 16 anos e estudo na ETEC de Peruíbe no curso de Desenvolvimento de Sistemas. Sou apaixonado por tecnologia e esportes, especialmente vôlei. Tenho interesse em programação, design e desenvolvimento mobile, e criei esta página usando React Native como parte dos meus estudos.
      </Text>
      <Card style={styles.card}>
        <AssetExample />
      </Card>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'black',
    padding: 8,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
  },
  card: {
    backgroundColor: 'transparent', // deixa o fundo do card invisível
    elevation: 0, // remove sombra no Android
  },
});
