import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
  FlatList
} from 'react-native';

// Arreglo estático de tareas
const tasks = [
  {
    title: 'Pasear el perro',
    done: false,
    date: new Date()
  },
  {
    title: 'Pasear el gato',
    done: false,
    date: new Date()
  }
];

export default function App() {

  // En JS puro simplemente desestructuramos { item } sin tipos
  function renderItem({ item }) {
    // Usamos item.title porque así se llama la propiedad en nuestro array
    return (
      <View style={styles.taskItem}>
        <Text style={styles.text}>{item.title}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Tareas por hacer</Text>

      <View style={styles.inputContainer}>
        <TextInput style={styles.textInput} placeholder="Indica la Tarea por hacer" />
        <TouchableOpacity style={styles.addButtom}>
          <Text style={styles.whiteText}>Agregar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.scrollContainer}>
        {/* Agregamos keyExtractor para que cada elemento tenga un identificador único */}
        <FlatList
          renderItem={renderItem}
          data={tasks}
          keyExtractor={(item, index) => index.toString()}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 40, // Un poco más de margen por el notch de algunos teléfonos
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    backgroundColor: 'white',
    padding: 5 // Cambiado de '10' a número
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#6f6f6f',
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: '#333333',
  },
  whiteText: {
    fontSize: 16,
    color: '#ffffff',
  },
  inputContainer: {
    width: '100%',
    flexDirection: 'row',
    marginTop: 20,
    justifyContent:'space-between' 
  },
  textInput: {
    borderColor: '#6f6f6f',
    borderWidth: 1,
    width: Dimensions.get('screen').width * 0.60,
    paddingLeft: 15, // Cambiado de '15' a número
    borderRadius: 10,
  },
  addButtom: {
    backgroundColor: '#5897fb',
    justifyContent: 'center',
    alignItems: 'center',
    width: Dimensions.get('screen').width * 0.25,
    borderRadius: 10,
    //height: 40, // Le damos una altura fija para que se alinee bien con el TextInput
  },
  scrollContainer: {
    flex: 1, // Para que el contenedor de la lista ocupe el espacio restante
    width: '100%',
    marginTop: 20,
  },
  taskItem: {
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    width: '100%',
  }
});