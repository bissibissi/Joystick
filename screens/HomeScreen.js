import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, Alert } from 'react-native';
import { auth, db } from '../firebase';
import { collection, addDoc, getDocs } from 'firebase/firestore';

export default function HomeScreen({ navigation }) {
  const [robotName, setRobotName] = useState('');
  const [robots, setRobots] = useState([]);

  const handleAddRobot = async () => {
    if (robotName.trim() === '') {
      Alert.alert('Error', 'Debes escribir un nombre para el robot');
      return;
    }

    try {
      await addDoc(collection(db, 'robots'), {
        name: robotName,
        user: auth.currentUser.email,
      });
      Alert.alert('Éxito', 'Robot agregado');
      setRobotName('');
      fetchRobots();
    } catch (e) {
      Alert.alert('Error', 'No se pudo agregar el robot');
    }
  };

  const fetchRobots = async () => {
    const querySnapshot = await getDocs(collection(db, 'robots'));
    const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    setRobots(data);
  };

  useEffect(() => {
    fetchRobots();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Robots</Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre del robot"
        value={robotName}
        onChangeText={setRobotName}
      />
      <Button title="Agregar Robot" onPress={handleAddRobot} />

      <FlatList
        data={robots}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text style={styles.robot}>{item.name}</Text>}
        style={{ marginVertical: 20 }}
      />

      <Button title="Ir al Joystick" onPress={() => navigation.navigate('Joystick')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 5, marginBottom: 10 },
  robot: { fontSize: 18, marginVertical: 4 },
});
