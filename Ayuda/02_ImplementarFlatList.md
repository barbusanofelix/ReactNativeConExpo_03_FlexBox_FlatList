# IMPLEMENTACION DE FLATLIST
Ya hicimos la primera pare de la interface y ahora viene algo mas complejo que es implementar FlatList y modularizar los archivos.

El recuadro en rojo es lo que viene: FlatList
![alt text](image-3.png)

## PASO 1: DEFINIMOS UNA VISTA PARA ALBERGAR EL FLATLIST e IMPORTAMOS FlatList

El elemento FlatList no necesita una etiqueta adicional de cierre...se cierra en la misma etiqueta:

        `<FlatList/>`

```js
import React from "react";
import {
  View,              // Contiene todo lo renderizable
  Text,              // Para renderizar todos los textos
  StyleSheet,        // Para poder crear estilos
  TextInput,         // Entrada de texto
  TouchableOpacity,  // Boton
  Dimensions,         // Para dimensionar la pantalla
  FlatList           // IMPORTACION FLATLIST
} from 'react-native';


export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Tareas por hacer</Text>
      <View style={styles.inputContainer}>
        <TextInput style={styles.textInput} placeholder="Indica la Tarea por hacer" />
        <TouchableOpacity style={styles.addButtom} >
          <Text style={styles.whiteText}  >Agregar</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.scrollContainer}>

        {/* AQUI IRA FLATLIST  */} 
         <FlatList/>

      </View>

    </View>

  );
}


```
---

## PASO 2: FlatList necesita algunos elementos dundamentales.

* Un arreglo , llamemoslo data{}    (1)
* renderItem{}                      (2)

### 1. Al final de nuestro archivo definimos un arreglo estatico ( valor fijos ) que lo hemos llamado `tasks`

---
```js
/ Arregle estatico para empezar.
const tasks = [
  {
    title: 'Pasear el perro',
    done: false,
    date: new Date()
  },
  {
    title: 'Pasear el perro',
    done: false,
    date: new Date()
  }
]

```
---

Alimentamos nuestra data{} con el arreglo estatico creado.

```js
 {/* Aqui va FlatList */}
        <FlatList
          data={tasks}
        />
```

### 2. Incluimos a renderItem{} en el FlatList
El renderItem se encargara de renderizar los elementos que estan en data{tasks} pero tenemos que prepararlos para pasarlos a renderItem.

#### 2.A  PREPARAR UNA FUNCION DENTRO DE NUESTRA FUNCION APP QUE RECIBA UN ITEM Y HAGA UN RETURN
En este paso haremos el return solo de un texto para ir construyendo y entendiendo los pasos.

La funcion renderItem queda asi:

---
```js

export default function App() {

  function renderItem(item) {
        return(<Text>Esto es un item</Text>)
  }
  return (.....
  ```
  ---

Es decir renderItem estara devolviendo `<Text>Esto es un item</Text>` por cada item que reciba.

Por otro lado , en la llamada del FlatList se hace asi: A renderItem el parametro que se le pasa es la Funcion que creamos dentro de la funcion App().

---
```js

         {/* Aqui va FlatList */}
        <FlatList renderItem={renderItem} data={tasks}/>
```

y el resultado que veremos es:
![Primer resulado de render item](<WhatsApp Image 2026-05-27 at 1.43.33 AM.jpeg>)

Vemos que renderiza 2 lineas porque el archivo estatico tasks tiene 2 tarreas.

#### 2.B COMO PASAMOS LOS items QUE TIENE TASKS?
Hay que crear una `interface` de tasks.

# CAMBIO TOTAL PORQUE LA GUIA ERA PARA TYPE SCRIPT ....ASI QUE PREGUNTA A LA IA COMO HACERLO EN JAVASCRIPT:




# AQUI LA EXPLICACION:

## 1. ¿Cómo funciona FlatList por detrás? (Lazy Rendering)
A diferencia de un contenedor de scroll normal (ScrollView o un .map()), FlatList no renderiza todos los elementos de la lista a la vez. Si tienes un array con 1,000 tareas, FlatList solo va a dibujar en la pantalla las que caben en el ojo del usuario (más un pequeño margen por encima y por debajo para que el scroll sea fluido).

## Virtualización y Reciclaje: 
Conforme el usuario hace scroll hacia abajo y una tarea desaparece por la parte superior, FlatList destruye de la memoria los componentes que ya no se ven (o los recicla) y crea dinámicamente los que van apareciendo por abajo.

## Eficiencia: 
Gracias a esto, da igual si tu lista tiene 10 elementos o 20,000; el consumo de memoria de tu teléfono se mantiene prácticamente igual de bajo.

## 2. Los 3 Parámetros Esenciales (Props)
Para que FlatList funcione, necesita obligatoriamente tres cosas: Qué datos pintar, Cómo pintarlos y Cómo identificarlos.

### A. data (La fuente de información)
Es un array (un arreglo) de JavaScript que contiene objetos. Cada objeto representa un elemento de tu lista (en tu caso, una tarea).

```JS
data={tasks}
```

### B. renderItem (La plantilla o molde)
Es una función que le dice a React Native: "Por cada objeto que encuentres en el array data, ejecuta esta función para saber qué diseño de interfaz debo pintar".

Esta función recibe un parámetro muy especial. FlatList no te pasa el objeto directamente; te pasa un objeto contenedor que tiene varias propiedades dentro, siendo la más importante la propiedad llamada `item`.

Por eso se usa la desestructuración de JavaScript con llaves `{ item }`:

---
```JS
// FlatList te envía algo como: { item: { title: 'Pasear el perro' }, index: 0 }
// Al poner las llaves, "atrapas" directamente el objeto 'item' de la tarea.
renderItem={({ item }) => (
  <Text>{item.title}</Text>
)}
```
---

### C. keyExtractor (El identificador único)
React Native necesita un identificador único (un "ID") para cada elemento de la lista. Esto le permite saber exactamente qué elemento cambió, se movió o se eliminó sin tener que redibujar toda la pantalla entera.

---
```JS
// Toma el item actual y su posición en el array (index), y devuelve un String único.
keyExtractor={(item, index) => index.toString()}
```
---

### 3. ¿Cómo se logra pasar la información? (El flujo del dato)
Para entender cómo se conecta todo, imagínalo como una línea de ensamblaje en una fábrica:

[ Array 'tasks' ]  ---> Pasa uno a uno a través de --->  [ renderItem ]  ---> Resultado final en pantalla
  (Materia prima)                                        (El molde/máquina)       (Interfaz de usuario)

FlatList toma el control. Ve que en data hay 2 elementos.

Agarra el primer elemento: { title: 'Pasear el perro', done: false, ... }.

Internamente, FlatList crea un paquete y se lo envía a renderItem. El paquete se ve así:

---
```JS
const paquete = {
  item: { title: 'Pasear el perro', done: false, date: ... },
  index: 0
}
```
---

Tu función renderItem({ item }) recibe ese paquete, abre las llaves, extrae el item y ejecuta tu código:

---
```JS
return <Text>{item.title}</Text>; // Da como resultado: <Text>Pasear el perro</Text>
```
---

FlatList inyecta ese componente visual en la pantalla y repite el proceso para el siguiente elemento del array.

### 4. Dos formas de escribir renderItem
En tu código tenías la función declarada afuera de la pantalla de retorno. Ambas formas son válidas, pero mira cómo cambia la sintaxis en JavaScript:

Opción 1: Declararla por fuera (Como la tenías, más limpio para códigos grandes)

---
```JS
// Recibe el "paquete" de FlatList, desestructura 'item'
function renderItem({ item }) {
  return (
    <View style={styles.taskItem}>
      <Text>{item.title}</Text>
    </View>
  );
}
```
---

// Dentro de tu JSX principal solo la referencias por su nombre:
<FlatList 
  data={tasks}
  renderItem={renderItem} // Solo pasas la referencia, FlatList se encarga de ejecutarla
  keyExtractor={(item, index) => index.toString()}
/>

### Opción 2: Declararla "en línea" (Inline arrow function)
Es muy común verla así en tutoriales si el diseño es pequeño:

---
```js
<FlatList 
  data={tasks}
  keyExtractor={(item, index) => index.toString()}
  renderItem={({ item }) => (
    <View style={styles.taskItem}>
      <Text>{item.title}</Text>
    </View>
  )}
/>
```
---

# En caso de que pinche un elemento de la lista generada , con un boton onpress, como sabre que elemento se pincho?

Para saber exactamente qué elemento se pinchó, la clave está en aprovechar que renderItem tiene acceso al item actual en cada vuelta del bucle.

Como renderItem se ejecuta de forma individual para cada tarea del array, puedes pasarle ese item (o su id/index) como argumento a una función cuando el usuario presione el botón.

Para lograrlo, se utiliza una función flecha en línea (() => ...) dentro del onPress. Aquí te explico a detalle cómo se hace y por qué funciona.

## Paso 1: Crear la función que recibirá la tarea pinchada
Primero, defines una función dentro de tu componente App que se encargue de hacer algo con la tarea seleccionada (por ejemplo, mostrar un aviso o marcarla como completada).

---
```js
const manejarPresion = (tarea) => {
  alert("Pinchaste la tarea: " + tarea.title);
  console.log("Datos completos del elemento:", tarea);
};
```
---
## Paso 2: Conectar el onPress en tu renderItem
Dentro de la función renderItem, modificas tu diseño para incluir un componente que detecte el toque (como TouchableOpacity). En su propiedad onPress, ejecutas la función anterior pasándole el item de esa fila:

---
```js
function renderItem({ item }) {
  return (
    // Envolvemos el elemento en un TouchableOpacity para que toda la fila sea clickeable
    <TouchableOpacity 
      style={styles.taskItem} 
      onPress={() => manejarPresion(item)} // <--- ¡Aquí ocurre la magia!
    >
      <Text style={styles.text}>{item.title}</Text>
    </TouchableOpacity>
  );
}
```
---

## ¿Por qué es necesario poner () => manejarPresion(item)?
Este es uno de los errores más comunes al empezar en React / React Native.

## Si escribes esto: onPress={manejarPresion(item)} (Incorrecto)
JavaScript va a ejecutar la función inmediatamente cuando la pantalla se esté renderizando, sin esperar a que el usuario pinche nada. Te saldrán alertas automáticamente al abrir la app.

## Si escribes esto: onPress={manejarPresion} (Incompleto)
La función esperará al click para ejecutarse, pero React Native no sabrá cuál de todas las tareas presionaste; no te llegará el parámetro item.

## Al escribir esto: onPress={() => manejarPresion(item)} (Correcto)
Le estás diciendo a React Native: "Oye, no hagas nada todavía. Guarda esta pequeña función anónima en memoria y solo ejecútala cuando el usuario pinche este elemento específico. Cuando lo haga, corre la función manejarPresion y pásale los datos de este item en particular".

# Código Completo de Ejemplo
Mira cómo quedaría integrado en tu estructura actual. Agregué el TouchableOpacity directamente en cada elemento de la lista para que al tocar cualquier parte de la tarea sepa cuál es:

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

const tasks = [
  { title: 'Pasear el perro', done: false, date: new Date() },
  { title: 'Pasear el gato', done: false, date: new Date() }
];

export default function App() {

  // Esta función recibe el objeto "item" del elemento que fue presionado
  const manejarPresion = (tarea) => {
    alert(`Has seleccionado: ${tarea.title}`);
    // Aquí podrías cambiar el estado de 'done', borrarla, etc.
  };

  // renderItem tiene acceso a 'item' gracias a FlatList
  function renderItem({ item }) {
    return (
      <TouchableOpacity 
        style={styles.taskItem} 
        onPress={() => manejarPresion(item)} // Le pasamos el item actual
      >
        <Text style={styles.text}>{item.title}</Text>
        <Text style={styles.subtext}>Tocá para seleccionar</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Tareas</Text>
      
      <View style={styles.scrollContainer}>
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
    marginTop: 40, 
    flex: 1,
    backgroundColor: 'white',
    padding: 10
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#6f6f6f',
  },
  text: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '500'
  },
  subtext: {
    fontSize: 12,
    color: '#999999',
    marginTop: 4
  },
  scrollContainer: {
    flex: 1, 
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
```
---

De esta manera, gracias al scope (alcance) de JavaScript, cada botón de la lista se queda "recordando" de manera única los datos del elemento al que pertenece. Si tocas el primero, enviará el objeto del perro; si tocas el segundo, enviará el del gato.


# Como es pasar el id/index?

Pasar el id o el index (la posición del elemento en el array) funciona bajo el mismo principio que pasar el objeto completo, pero tiene una ventaja enorme: es mucho más eficiente y limpio cuando necesitas actualizar o borrar elementos dentro del array de tareas usando estados (useState).

## cómo se captura y cómo se pasa tanto el index como un id único.

### Opción 1: Pasar el index (La posición en el array)
FlatList no solo te provee el item dentro de renderItem, sino que también te da automáticamente el index (0 para el primer elemento, 1 para el segundo, etc.).

Para recibirlo, solo tienes que agregar , index dentro de las llaves de desestructuración de tu función.

Así se hace:

---
```Js
// 1. Ahora atrapamos tanto el 'item' como el 'index' que nos da FlatList
function renderItem({ item, index }) {
  return (
    <TouchableOpacity 
      style={styles.taskItem} 
      onPress={() => eliminarTarea(index)} // <--- Pasamos el número del index
    >
      <Text style={styles.text}>{item.title}</Text>
      <Text style={styles.subtext}>Eliminar tarea número: {index}</Text>
    </TouchableOpacity>
  );
}
```
---

La función receptora recibiría un número:

---
```js
const eliminarTarea = (posicion) => {
  console.log("Se presionó el index número: ", posicion);
  // Aquí podrías usar un .filter() para quitar ese index del array
};
```
---


### Opción 2: Pasar un id propio (La mejor práctica)
Aunque usar el index es fácil, en aplicaciones reales no se recomienda para modificar listas porque si ordenas la lista, borras un elemento o filtras, los índices de los elementos cambian y puedes terminar borrando la tarea equivocada.

La mejor práctica es que cada objeto de tu array tenga su propio identificador único (id).

#### 1. Primero, aseguras tus datos con un id:

---
```js
const tasks = [
  { id: '1a2b', title: 'Pasear el perro', done: false },
  { id: '3c4d', title: 'Pasear el gato', done: false }
];
```
---

#### 2. Así se pasa el id en el renderItem:
Aquí no necesitas el index de la lista, simplemente extraes la propiedad id directamente desde tu objeto item.

---
```js
function renderItem({ item }) {
  return (
    <TouchableOpacity 
      style={styles.taskItem} 
      onPress={() => marcarComoCompletada(item.id)} // <--- Pasamos el ID único del objeto
    >
      <Text style={styles.text}>{item.title}</Text>
    </TouchableOpacity>
  );
}
```
---

### 3. Tu función receptora buscará por ID:

---
```js
const marcarComoCompletada = (idUnico) => {
  console.log("El ID de la tarea pinchada es:", idUnico);
  // Aquí buscarías en tu array el objeto que tenga ese mismo id para cambiar su estado a 'done: true'
};
```
---

Resumen visual de qué estás enviando en el onPress:
Objeto entero: onPress={() => miFuncion(item)} -> Envías { id: '1a', title: '...', done: false }

**El Index:** onPress={() => miFuncion(index)} -> Envías un número como 0 o 1

**El ID:** onPress={() => miFuncion(item.id)} -> Envías una cadena de texto como '1a' o '3c'

Cualquiera de las tres opciones requiere obligatoriamente la estructura de la función flecha `() =>` **para evitar que se ejecute sola al cargar la pantalla.** Para lo que estás haciendo (una lista de tareas pendientes), identificar cada elemento por su id o su index te va a hacer la vida muchísimo más fácil cuando implementes las funciones de agregar y borrar.




