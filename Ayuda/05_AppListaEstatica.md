Veamos como se logra el trabajo con esta AppListaEstatica.js

![alt text](<WhatsApp Image 2026-05-27 at 6.16.49 PM.jpeg>)

Como se ve en la imagen, aparecen 2 Tareas y la alternativa que muestra es "Toca para seleccionar" 

Al seleccionar 1 de ellas: Por ejemplo Pasear el Gato , muestra en un Alert la tarea seleccionado y su indice. 

![alt text](<WhatsApp Image 2026-05-27 at 6.21.16 PM.jpeg>)

# DETALLE DEL CODIGO:

El codigo esta dividido en las partes de:

>1. Importaciones
>2. Definir la lista estatica de tareas.
>3. La funsion principal App
    3.1 Funsion manejarPresion
    3.2 Funsion renderItem
    3.3 Renderizado de la pantalla
>4. Estilos de los elementos renderizados.    

Veamos cada parte:

## 1. Importaciones
Se hacen las importaciones de los elementos requeridos en una o varias instrucciones. 


---
```js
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
```
---







