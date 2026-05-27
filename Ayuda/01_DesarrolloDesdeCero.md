
# DESARROLLO DE APLICCION DESDE CERO.

El App.js original le coloque el nombre AppOriginal.js y cree un nuevo archivo App.js que tiene que estar dentro de la carpeta 02_FlexBox

Si esta mal ubicado el archivo mostrará este error: Creo que lo mas importante es que indica: `"...Unable to resolve module ./App.."`
, es decir, no lo encuentra:

![alt text](<WhatsApp Image 2026-05-26 at 6.14.24 PM.jpeg>)

Al regresarlo a la raiz de la carpeta veremos:

El Hola Mundo aparece totalmente arriba , mezclado con la barra de status.
![Fijarse en esquina superior izquierda](<Inicial del Hola Mundo.jpeg>)

Para lograr lo anterior:
1. Tenemos que importar:
React desde 'react'
View y Text desde 'react-native'

Luego tenemos que crear la funcion:

---
```js
export default function App() {
    return ( );
}
```
---
Y para renderizar en la pantalla siempre tenemos que agregar el componente `View` y dentro de View el componente `Text`  ( Ambos con mayuscula ) y ya vimos que fueron importados previamente. 

Dentro del Text colocamos lo que queremos renderizar: Hola Mundo ( sin comillas)
---
```js
import React from "react";
import { View, Text } from 'react-native';


export default function App() {
    return (
        <View>
            <Text>Hola Mundo</Text>
        </View>
    );
}
```
---

al aplicar el comando `npx expo start` y scanear el codigo QR veremos la aplicacion corriendo.

# APLICACION DE ESTILOS:
Para aplicar los estilos CSS tenemos que importar el elemento `StyleSheet` from 'react-native'

Para usar los estilos creamos una constante, styles,  que tendra una instancia de StyleSheet. La instruccion es :

`const styles = StyleSheet.create({});` (1) y dentro de las llaves van los estilos.

Como se definen los estilos? 
Entre las llaves de (1) colocamos el nombre del estilo, digamos title, y volvemos a abrir llaves {} en los cuales incluiremos la clave-valor del estilo. Ejemplo:

title:{fontSize:20,}, 

Vamos a llevarlo al codigo:

Sino hemos hecho la importacion de SyeleSheet nos generara un error: `Reference Error. Property StyleSheet does not exist, stack :....`
![alt text](<WhatsApp Image 2026-05-26 at 6.54.11 PM.jpeg>)

Para solucionarlo hay que incluir la importacion y recargar.
...ver lo en `import { View, Text, StyleSheet } from 'react-native';` y aunque el estilo esta creado, como no lo tiene asignado el componente de Text pues no se aplica..
```js
import React from "react";
import { View, Text, StyleSheet } from 'react-native';


export default function App() {
    return (
        <View>
            <Text>Hola Mundo</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize: 40,
    },

});

```

## APLICACION DE UN ESTILO:

En la linea de Text que queremos aplicar el estilo usaremos:

 `<Text style={styles.title}>Hola Mundo</Text>`

 Es decir, dentro de la etiqueta Text: `<Text sylyle={}>` y alli llamamos al estilo que creamos, como ya se vio arriba...

 Al recargar la pagina, por fin veremos el hola mundo, al ponerlo un tamaño de 40 ( En react-native no se usa ninguna unidad. El valor  de 40 son pixeles relativos ( tienen que ver con ell dispositivo)

 ![Ahora si se ve claramente el Hola Mundo](<WhatsApp Image 2026-05-26 at 7.10.22 PM.jpeg>)

Escrinbi red sin estar envuelto en comillas y lanza un error '[runtime not ready]: ReferenceError: Property 'red' doesnot exist. En realidad escribi red sin las comillas y debe ir dentro de comillas.
![alt text](<WhatsApp Image 2026-05-26 at 7.10.22 PM-1.jpeg>)

Al colocar 'red'
![alt text](<WhatsApp Image 2026-05-26 at 7.19.19 PM.jpeg>)

El archivo corrio bien , mostrando la pantalla anterior:

---
```js
mport React from "react";
import { View, Text, StyleSheet } from 'react-native';


export default function App() {
    return (
        <View>
            <Text style={styles.title}>Hola Mundo</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize: 40,
        color: 'red',
    },

});

```
---

# COLORES 
Acepta por nombre: 'red', 'black',....
Acepta Hexadecimal ( mas preciso), '#000' ( igual entre '  ')

# ESTILIZAR UN VIEW:
Por defecto react native usa Flex Box, con la diferencia , respecto al HTML , que por defecto los elementos se colocan en columnas y no fila.

Las propiedades Flex se aplican igual solo que las propiedades que tienen el simbolo - se cambian por camelCase ( se elimina el - ) 

A container le puse las propiedades :

Asi centro el texto, tanto vertical como horizontal. 
Para lograr eso tuve que definir que el contenedor fuera el 100% en ancho y alto que es igual a poner flex:1,
Es decir, sin poner height:100% y width:'100%' no centro e titulo
![alt text](<WhatsApp Image 2026-05-26 at 7.48.06 PM.jpeg>)

Asi quedo el codigo completo:

```js
import React from "react";
import { View, Text, StyleSheet } from 'react-native';


export default function App() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Hola Mundo</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex:1,                   // Es igual que poner height:'100%', y width:'100%',
        alignItems: 'center',     // Alineacion horizontal
        justifyContent:'center', // Alineacion vertical
        },
    title: {
        fontSize: 30,
        color: 'red',
    },

});

```
---
Por defecto el posicionamiento de un elemento es al principio y arriba, es como tener :

`lignItems: 'flex-start',           justifyContent: 'flex-start',`

# DESARROLLO DE LA INTERFAZ

Vamos a desarrollar la siguiente interfaz o pantalla: ( despues las funcionalidades) 

![alt text](image.png)

# DESAROLLO DE LA CABECERA:

En la imagen podemos ver que ya desarrolle la cabecera.
![Cabecera desarrollada](<WhatsApp Image 2026-05-26 at 11.19.26 PM.jpeg>)

## Puntos mas importantes del desarrollo:

El codigo quedo asi, luego del mismo detallaré lo mas importante:
---
```js
import React from "react";
import {
    View,              // Contiene todo lo renderizable
    Text,              // Para renderizar todos los textos
    StyleSheet,        // Para poder crear estilos
    TextInput,         // Entrada de texto
    TouchableOpacity,  // Boton
    Dimensions         // Para dimensionar la pantalla
} from 'react-native';


export default function App() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Mis Tareas por hacer</Text>
            <View style={styles.inputContainer}>
                <TextInput style={styles.textInput} />
                <TouchableOpacity style={styles.addButtom} >
                    <Text style={styles.whiteText}  >Agregar</Text>
                </TouchableOpacity>
            </View>

        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        marginTop: 20,
        flex: 1,                // Es igual que poner height:'100%', y width:'100%',
        alignItems: 'flex-start',     // Alineacion horizontal
        justifyContent: 'flex-start', // Alineacion vertical
        backgroundColor: 'white',
        padding: '20'
    },
    title: {
        fontSize: 30,
        color: '#6f6f6f',
    },
    text: { // texto normal
        fontSize: 16,
        color: '#6f6f6f',
    },
    whiteText: { // texto normal
        fontSize: 16,
        color: '#ffffff',
    },
    // Contenedor del Input
    inputContainer: {
        width: '100%',  // Le agregue esto para que tome toda la linea 
        flexDirection: 'row',
        marginTop: 20,
        // Sin width:'100% ' no toma el space-between
        justifyContent: 'space-between',
    },
    // El propio textInput 

    textInput: {
        borderColor: '#6f6f6f',  // Color del borde
        borderWidth: 1,  // Borde de 1
        // Dimesionar el textImput al 70% de la pantalla.
        width: Dimensions.get('screen').width * 0.60,
        paddingLeft: '15',  // Separa el texto interno del borde del TextInput
        borderRadius: 10,
    },
    // Estilo del boton Agregar que es un Touchable
    addButtom: {
        backgroundColor: '#5897fb',
        justifyContent: 'center',
        alignItems: 'center',
        width: Dimensions.get('screen').width * 0.25,
        borderRadius: 10,
    },


});

```
Podemos ver, en forma Glabal que los `View` renderizados son 2:

```js
  <View style={styles.container}>
        <Text style={styles.title}>Mis Tareas por hacer</Text>

        <View style={styles.inputContainer}>
            <TextInput style={styles.textInput} />
            <TouchableOpacity style={styles.addButtom} >
                <Text style={styles.whiteText}  >Agregar</Text>
            </TouchableOpacity>
        </View>
  </View>
```
---
* A. El `View` que renderiza el Titulo central : `Mis Tareas por hacer`  
* B. El `View` que contiene el TextInput y contine el boton Agregar. El boton es el TouchableOpacicy.

El `View` A, que es el contenedor de toda la pagina,  tiene los estilos:

```css
 container: {
        marginTop: 20,
        flex: 1,                // Es igual que poner height:'100%', y width:'100%',
        alignItems: 'flex-start',     // Alineacion horizontal
        justifyContent: 'flex-start', // Alineacion vertical
        backgroundColor: 'white',
        padding: '20'
    },
    title: {
        fontSize: 30,
        color: '#6f6f6f',
    },
```
### Separar el contenedor del TOP : 
Usamos el `margingTop:20`   ( No lleva px y es un entero )

### Expandir el contenedor a la pantalla:
Usamos `flex:1` 
Esto equivale a colocar:

         height:'100%', 
         width:'100%'

### Separar todo el contenido en la pantalla completa de los bordes:

       padding:'20',     // ( Número va entre '  ' )

### DEFINICION DE ESTILOS PARA TEXTOS:

Definimos los estilos para textos para aplicarlos a uno o varios elementos: title, text y whiteText , que se puede ver sonde se aplicaron a traves de la asignacion de estilos.

---
```css
title: {
        fontSize: 30,
        color: '#6f6f6f',
    },
text: { // texto normal
        fontSize: 16,
        color: '#6f6f6f',
    },
whiteText: { // texto normal
        fontSize: 16,
        color: '#ffffff',
    },
```
---

### ESTILOS DEL CONTENEDOR QUE CONTIENE EL INPUT Y BOTON AGREGAR:
El inputContainer contiene al TextInput y al boton Agregar.

---
```CSS
// Contenedor del Input
    inputContainer: {
        width: '100%',  // Le agregue esto para que tome toda la linea 
        flexDirection: 'row',
        marginTop: 20,
        // Sin width:'100% ' no toma el space-between
        justifyContent: 'space-between',
    },
    // El propio textInput 

```
---

#### Mostrar el TextInpu y boton en misma linea:
Para hacer que sus hijos, el TextInput y el Boton se vean uno junto al otro colocamos:


    flexDirection: 'row',

#### Para abarcar el 100% o ancho de la pantalla:

    width: '100%',  // Le agregue esto para que tome toda la linea 

#### Para separar el TextInput del boton, uno hacia cada extremos de la linea:

    justifyContent: 'space-between',
    marginTop: 20,         // Separarlo del "Mis Tareas por hacer


### ESTILOS DEL TEXTINPUT Y EL BOTON AGREGAR.
La propiedad mas resaltante e interesante es usar `Dimensions`

## USO DE DIMENSIONS
Si agregamos un View adicional, debajo del View del TextInput+Boton, con la cadena `{Dimensions.get('screen').width}` nos dara el ancho de la pantalla: 360
 

Añadi este View para probar: 
`<View>
   <Text>{Dimensions.get('screen').width}</Text>
   <Text>{Dimensions.get('screen').height}</Text>
</View>
`
El resultado de los View : 360 x 780.
Importante notar que la funcion la coloque entre {}
![Pantalla con su ancho y altoa](image-1.png)

#### ESTILO APLICADO AL ANCHO DEL TEXTINPUT Y AL ANCHO DEL BOTON
Se aplicó un estilo que se ajustará automaticamwente al cambiar de pantalla. 
Al colocar los anchos del Input y el boton usando:

    width: Dimensions.get('screen').width * 0.60,
    width: Dimensions.get('screen').width * 0.25,

respectivamnte, significa que sus anchos dependeran del ancho de la pantalla.
En este caso, que tenemos 360, 

        el input será de 360x0.60= 216
        el boton sera de 360x0.25=  90
                                    ---
                                    306

Por curiosidad : La pantalla es de 360 -306 = Quedan 54 ( que por cierto de padding del contenedor principal le coloque 20 por todos los lados asi que realmente 54-40 = 14 )

Para verificar le coloque un padding de 26.5 ( 26.5 x 2 = 53 ) y como puede apreciarse en la imagen pues el InputText y el Boton casi estan pegados....si se coloca >= 27 se pegan totalmnte pues el padding los obliga a unirse al quitar el espacio. 
![Padding de 26,7 ](image-2.png)

#### OTRAS PROPIEDADES A COMENTAR:

Separar el texto del margen izquierdo dentro del InputText: 

    paddingLeft: '15',  // Separa el texto interno del borde del TextInput
    
Redondear las esquinas:

    borderRadius: 10,

Centrar horizontalmnte y verticalmente el texto dentro del boton:

    justifyContent: 'center',
    alignItems: 'center',



```CSS
    // El propio textInput 

    textInput: {
        borderColor: '#6f6f6f',  // Color del borde
        borderWidth: 1,  // Borde de 1
        // Dimesionar el textImput al 70% de la pantalla.
        width: Dimensions.get('screen').width * 0.60,
        paddingLeft: '15',  // Separa el texto interno del borde del TextInput
        borderRadius: 10,
    },
    // Estilo del boton Agregar que es un Touchable
    addButtom: {
        backgroundColor: '#5897fb',
        justifyContent: 'center',
        alignItems: 'center',
        width: Dimensions.get('screen').width * 0.25,
        borderRadius: 10,
    },

```

### PLACEHOLDER: AGREGAR UN TEXTO DE AYUDA EN UN INPUT
En el TextInput añadimos la propiedad placeholder="Indica la Tarea por hacer"  y ese texto se mostrara en la pantalla.

 `<TextInput style={styles.textInput} placeholder="Indica la Tarea por hacer"/>`

El texto aparece dentro del cajon del InputText
 ![placeholder](<WhatsApp Image 2026-05-27 at 12.45.20 AM.jpeg>)



