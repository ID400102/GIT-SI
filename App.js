import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  function showWelcome() {
    if (name.trim() === '') {
      Alert.alert('Erreur', 'Veuillez saisir votre prénom.');
      return;
    }

    setMessage(`Bienvenue, ${name.trim()} !`);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>React Native pour BAKELI</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Ibrahima</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Exemple : Awa"
        />

        <Button title="Afficher le message" onPress={showWelcome} />

        {message !== '' && <Text style={styles.message}>{message}</Text>}
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  message: {
    marginTop: 16,
    textAlign: 'center',
    fontSize: 18,
    color: '#2563EB',
  },
});
