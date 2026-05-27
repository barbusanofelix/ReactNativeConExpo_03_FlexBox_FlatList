Para asegurar conexion con el movil, corremos expo con:

En la terminal, en la carpeta del proyecto:

    `npx expo start --tunnel`

Nota: Si es la primera vez que lo usas, la terminal te **preguntará si deseas instalar @expo/ngrok**. Dile que sí (y).

Generó  error instalando @expo/ngrok?

![Error al instalar @expo/ngrok](image-4.png)

Cerramos Visual Studio Code. 
Tenemos que volver a abrirlo como administrador y volver a correr  `npx expo start --tunnel`

Para abrir VS Code como adminsitardor, buscamos la ubicacion del archivo: 
En la lupa buscamos VS Code: Boton derecho sobre el nombre y seleccionamos abrir ubicacion del archivo.
( La opcion de correrlo directo como administrador supongo que tambien deberia funcionar)
![alt text](image-5.png)

Al irnos por la opcion de abrir en la ubicacion :
* Boton derecho sobre VS Code - SEleccionamos ejecutar como adminsitrador.
* Al abrir VS Code, abrimos la terminal en la carèta del proyecto y volvemos a ejecutar:

    `npx expo start --tunnel`

* Le decimos que si ( y= yes ) si pide instalar `@expo/ngrok`
* Luego leemos el codigo QR con la camara del movil y presionamos en el link que mostrara la pantalla.



Escanea el nuevo QR generado.    

Siguio dando problemas y la IA indico ejecutar:

`New-NetFirewallRule -DisplayName "Expo Metro Bundler" -Direction Inbound -Program Any -LocalPort 8081 -Protocol TCP -Action Allow`

y el resulyado fue:

Name                          : {ec2113a6-8f74-423e-8add-ca09bf600e64}
DisplayName                   : Expo Metro Bundler
Description                   : 
DisplayGroup                  : 
Group                         : 
Enabled                       : True
Profile                       : Any
Platform                      : {}
Direction                     : Inbound
Action                        : Allow
EdgeTraversalPolicy           : Block
LooseSourceMapping            : False
LocalOnlyMapping              : False
Owner                         : 
PrimaryStatus                 : OK
Status                        : Se analizó la regla correctamente desde el 
                                almacén. (65536)
EnforcementStatus             : NotApplicable
PolicyStoreSource             : PersistentStore
PolicyStoreSourceType         : Local
RemoteDynamicKeywordAddresses : {}
PolicyAppId                   : 
PackageFamilyName             :


Luego ya corrio bien con el :

        npx expo start


# COMANDOS EXPO MIENTRAS CORREMOS LA APP:
En la teerminal, debajo del QR aparecen varios comandos que se activan al presionar la letra que se indica en el mismo ( estando en la terminal donde corrimos , como queriendo escribir en ella):

Los comandos esenciales del día a día
## r │ reload app (Recargar la aplicación)
Aunque Expo tiene "Fast Refresh" (recarga automática cuando guardas cambios en el código), a veces el estado de la app se queda "atascado" o da un error raro de renderizado. Pulsando la r en la terminal fuerzas a que la app se vuelva a compilar y se recargue limpia en tu móvil desde el principio, sin perder la conexión.

## m │ toggle menu (Alternar menú de desarrollador)
Abre un menú oculto en la pantalla de tu móvil. Desde ese menú puedes recargar la app manualmente, activar o desactivar las alertas de rendimiento o habilitar el inspector de elementos para ver los márgenes y rellenos de tus componentes. (Truco: también se abre agitando el móvil físicamente).

## a │ open Android (Abrir en Android)
Si tienes un emulador de Android instalado en el PC (con Android Studio) o si tienes el móvil conectado por cable USB con la depuración activada, al pulsar la a, Expo busca ese dispositivo y le inyecta la aplicación directamente, sin necesidad de escanear el código QR.

Los comandos de depuración y utilidades
## j │ open debugger (Abrir el depurador)
Abre las herramientas de desarrollo en tu navegador web (como las de Chrome). Es vital cuando necesitas ver los console.log() detallados, inspeccionar errores de red de tus llamadas a APIs o pausar la ejecución del código para encontrar un fallo complejo.

## shift + m │ more tools (Más herramientas)
Despliega un submenú con opciones avanzadas en la terminal, como por ejemplo la opción de vaciar la caché de Expo o revisar problemas específicos del emulador.

## o │ open project code in your editor (Abrir código del proyecto)
Simplemente le dice al sistema operativo que abra la carpeta actual en tu editor de código predeterminado. Como ya estás dentro de VS Code trabajando, normalmente no te hará falta usarlo.

Las opciones de arquitectura (Para más adelante)
## s │ switch to development build (Cambiar a compilación de desarrollo)
Por ahora estás usando Expo Go, que es como una "caja de arena" prefabricada para aprender y probar. Si en el futuro necesitas instalar librerías nativas muy avanzadas (como Bluetooth, compras integradas o modificar código en Java/Swift), Expo Go ya no te servirá. Pulsar la s inicia el proceso para crear tu propia versión personalizada de Expo Go ("Development Build") adaptada solo a tu proyecto.

## w │ open web (Abrir en entorno web)
React Native permite que el mismo código sirva para móviles y para páginas web. Si pulsas la w, intentará compilar tu aplicación para abrirla en una pestaña de tu navegador como si fuera una web normal. (Nota: requiere instalar una librería extra llamada react-dom si no venía en la plantilla).

## ? │ show all commands (Mostrar todos los comandos)
Te muestra la lista completa de atajos de teclado disponibles por si se te olvida alguno.