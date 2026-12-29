---
source-hash: 2e48c3b33b0a1b2f2052d01d162cbc2eea2150966936da2a46c59204f2985986
sidebar_position: 5
title: Registros de fallos
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';
import InfoIncompleteArticle from '@site/src/components/_infoIncompleteArticle.mdx';


## Descripción general {#overview}

Los registros de fallos son herramientas de diagnóstico valiosas que ayudan a los desarrolladores a identificar y solucionar problemas y errores que causan que la aplicación se bloquee o se comporte de forma inesperada. Es posible compartir los registros de su dispositivo con el equipo de desarrollo de OsmAnd. Si OsmAnd se cierra de forma inesperada, la aplicación también ofrece enviar un informe de fallos la próxima vez que se inicie.


## Registros de fallos y registros de la aplicación {#crash-and-app-logs}

OsmAnd le permite enviar dos tipos de datos a los desarrolladores:

- **Registros de fallos**. Se generan cuando la aplicación OsmAnd encuentra un error crítico o una excepción que provoca su bloqueo. Estos registros proporcionan información detallada sobre el estado de la aplicación durante el fallo, incluidos los datos de compilación, los seguimientos de pila, los mensajes de error y otros detalles relevantes.
- **Registros de la sesión o aplicación actual**. Un registro del flujo de registro de OsmAnd que captura varios eventos y mensajes. Estos registros ayudan a los desarrolladores a monitorear el comportamiento de la aplicación, rastrear el flujo de ejecución, rastrear acciones específicas e investigar problemas no relacionados con fallos. Los registros de Logcat suelen contener registros de actividad desde la última vez que se inició la aplicación.

:::caution Su información privada
Tenga cuidado al enviar registros de la aplicación, ya que pueden contener información privada como la ubicación del dispositivo, las consultas de búsqueda, los resultados de la creación de rutas y los datos de navegación.
:::


### Enviar registros desde la aplicación OsmAnd {#send-logs-from-osmand-app}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Enviar registros de fallos desde Android 1](@site/static/img/troubleshooting/send_logs_andr_5.webp)  ![Enviar registros de fallos desde Android 2](@site/static/img/troubleshooting/send_logs_andr_new_2.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Enviar registros de fallos desde iOS](@site/static/img/troubleshooting/send_logs_ios.webp)

</TabItem>

</Tabs>

1. Vaya a *<Translate android="true" ids="shared_string_menu,shared_string_help,send_crash_log"/>* o *<Translate android="true" ids="send_logcat_log"/>* (Android)/*Enviar registro de aplicación actual* (iOS). Dependiendo de su situación, seleccione el tipo de registro apropiado. Puede consultar la sección [Registros de fallos y registros de la aplicación](#crash-and-app-logs) para obtener detalles sobre las diferencias entre los tipos de registro.
2. En el menú emergente, elija dónde enviar o guardar los registros: una aplicación de correo electrónico, una aplicación de almacenamiento en la nube o un administrador de archivos para guardarlos en su dispositivo. Le recomendamos enviar los registros a `support@osmand.net`.
3. Si envía los registros por correo electrónico, toque el botón *Enviar*.

<!--
### Send Logs from iOS Devices {#send-logs-from-ios-devices}

1. Logs from iOS devices can be sent:

    - Automatically.
        - Navigate to OsmAnd app *<Translate ios="true" ids="shared_string_menu,shared_string_help,report_an_issues"/> (<Translate ios="true" ids="send_log"/>)*.  
        - Then, using your email app, we recommend sending the logs to `support@osmand.net`.

    - Manually.
        - Navigate to the iOS system app *Files → On my iPhone (or On my iPad) → OsmAnd Maps → Logs*.

    ![Send crash logs iOS 1](@site/static/img/troubleshooting/send_logs_ios_1.png)  ![Send crash logs iOS 2](@site/static/img/troubleshooting/send_logs_ios_2.png)

2. Send [IPS-format](https://docs.fileformat.com/misc/ips/#formats-for-ios-analytics-data) of logs and authorization data:
    - On iOS 15 or older: *Settings → Analytics → Analytics Data → OsmAnd Maps ips-format file*.
    - On iOS 16 or newer:  *Settings → Privacy & Security → Analytics & Improvements → Analytics Data → OsmAnd Maps ips-format file*.
    - Then, using your email app, we recommend sending the logs to `support@osmand.net`.

    ![Send crash logs iOS 1](@site/static/img/troubleshooting/send_log_ios.png)  ![Send crash logs iOS 2](@site/static/img/troubleshooting/log_1_ios.png)
-->

### Enviar informe de fallos después de un fallo {#send-crash-report-after-a-crash}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Si OsmAnd se cerró de forma inesperada durante la ejecución anterior, el cuadro de diálogo de fallos aparece la próxima vez que inicie la aplicación. Aparece después de que la aplicación se bloquee, después de que deje de responder (Android 11 y versiones posteriores) o después de un fallo en el código nativo de la aplicación (Android 12 y versiones posteriores). El cuadro de diálogo no aparece mientras la navegación está activa.

- *Enviar* — envía el informe de fallos directamente al equipo de desarrollo de OsmAnd, sin usar una aplicación de correo electrónico. Un mensaje confirma si el informe se envió.
- *Descartar* — cierra el cuadro de diálogo sin enviar el informe.

El informe contiene información técnica sobre el estado de la aplicación y el uso de memoria antes del fallo, junto con el registro reciente de la aplicación.

</TabItem>

<TabItem value="ios" label="iOS">

Si OsmAnd se cerró de forma inesperada durante la ejecución anterior, el cuadro de diálogo para compartir el registro de fallos aparece la próxima vez que inicie la aplicación. Aparece después de que la aplicación se bloquee o después de que el sistema la cierre de forma inesperada.

- *Enviar* — envía el informe de fallos directamente al equipo de desarrollo de OsmAnd, sin usar una aplicación de correo electrónico. Un mensaje confirma si el informe se envió.
- *Cancelar* — cierra el cuadro de diálogo sin enviar el informe.

El informe contiene información técnica sobre el estado de la aplicación y el uso de memoria antes del fallo, junto con el registro reciente de la aplicación.

</TabItem>

</Tabs>

## Histograma de montón para problemas de memoria (Android) {#heap-histogram-for-memory-problems-android}

:::caution Solo Android
:::

Un *histograma de montón* es una tabla que muestra qué ocupa la memoria Java de la aplicación: nombres de clases con recuentos y tamaños de objetos. Ayuda a los desarrolladores a identificar qué consume memoria cuando la aplicación se ralentiza, se bloquea o se cierra después de un tiempo. No contiene sus ubicaciones, nombres de pistas ni consultas de búsqueda. OsmAnd realiza un volcado completo de memoria en el dispositivo, lo convierte en el histograma y elimina el volcado de inmediato.

Realizar el volcado **congela la aplicación durante 5–10 segundos**. Si toca la pantalla durante ese tiempo, Android puede mostrar *OsmAnd no responde*. Por eso, la recopilación automática está **desactivada por defecto**.

**Cuándo activarlo:**

- OsmAnd se cierra solo o muestra *no responde* repetidamente, especialmente después de un tiempo de uso o al abrir la búsqueda, el mapa con muchos PDI o *Mis lugares* con muchas pistas.
- La aplicación se ralentiza cuanto más tiempo lleva ejecutándose y reiniciarla ayuda.
- El informe de fallos indica que la aplicación se quedó sin memoria (`OutOfMemoryError`).
- El soporte de OsmAnd le pidió que recopilara un histograma de montón.

**Cuándo dejarlo desactivado:**

- Uso diario y navegación, cuando la aplicación funciona correctamente.
- Fallos que ocurren inmediatamente al iniciar o con una acción específica como abrir un archivo. En ese caso, basta con un [registro de fallos](#send-logs-from-osmand-app) normal.

**Cómo recopilarlo y enviarlo:**

1. Active el [complemento de desarrollo de OsmAnd](../plugins/development.md) y vaya a *Menú principal → Complementos → Desarrollo de OsmAnd → Ajustes → Memoria → Memoria Java*.
2. En el panel *Volcado de montón*, elija una de las siguientes opciones:
    - **Recopilar en uso alto**. El histograma se recopila automáticamente cuando la memoria Java está casi llena, como máximo una vez cada 30 minutos, y se adjunta al siguiente informe de fallos. Siga usando la aplicación con normalidad hasta que vuelva a ocurrir el problema.
    - **Recopilar y analizar ahora**. Recopila el histograma de inmediato y muestra el resultado. Úselo cuando la aplicación ya esté lenta y *Memoria Java* muestre un uso alto.
3. Toque **Compartir informe** para enviar el último informe a los desarrolladores, o envíelo desde el cuadro de diálogo de fallos la próxima vez que se inicie la aplicación.
4. Desactive *Recopilar en uso alto* una vez enviado el informe.

![Memoria Java Android](@site/static/img/troubleshooting/heap_histogram_andr_1.webp)  ![Panel de volcado de montón Android](@site/static/img/troubleshooting/heap_histogram_andr_2.webp)


## Enviar archivos Tombstone (Android) {#send-tombstone-files-android}

:::caution Importante
¡Solo para usuarios avanzados!
:::

En ciertos casos complejos o inusuales, pueden ser necesarios los *[archivos Tombstone](https://source.android.com/docs/core/tests/debug)*. Estos archivos proporcionan seguimientos de pila detallados para todos los hilos en un proceso que falla (no solo el que causó el error), un mapa de memoria completo y una lista de todos los descriptores de archivo abiertos. Los archivos Tombstone son vitales para depurar y diagnosticar problemas relacionados con el código nativo en la plataforma Android.


### Usando su dispositivo {#using-your-device}

Para exportar archivos tombstone, debe generar un informe de errores utilizando la configuración del sistema Android:

1. Habilite las *Opciones de desarrollador* (esta pantalla está oculta por defecto).
    - Vaya a *Ajustes → Acerca del teléfono → Información del software* (esta ruta es válida para dispositivos Samsung).
    - Toque *Número de compilación* siete veces hasta que una ventana emergente confirme que el modo de desarrollador está activo.

2. Vaya a *Opciones de desarrollador*, generalmente ubicadas en la parte inferior de la lista de ajustes. También puede usar la función de búsqueda.
    - Toque la opción *Tomar informe de errores*.
    - Seleccione el tipo de informe de errores y toque *Informar*.
  
Una vez que el informe de errores esté listo, recibirá una notificación. Toque el cuadro de notificación para descargar el informe a su dispositivo. Descomprima el archivo y envíe los archivos tombstone al equipo de desarrolladores de OsmAnd (correo electrónico: `support@osmand.net`).

![Enviar registros de fallos desde Android 3](@site/static/img/troubleshooting/send_logs_andr_3.png)  ![Enviar registros de fallos desde Android 4](@site/static/img/troubleshooting/send_logs_andr_4.png)

:::note
Tenga en cuenta que los informes de errores pueden contener datos privados, incluido el uso de la aplicación o la ubicación.
:::

### Usando ADB {#using-adb}

El Android Debugging Bridge (ADB) es una herramienta de línea de comandos que permite a los desarrolladores depurar sus aplicaciones. Para usar ADB para exportar archivos tombstone, primero deberá descargarlo e instalarlo. Siga las instrucciones proporcionadas en el [sitio oficial para desarrolladores de Android](https://developer.android.com/tools/releases/platform-tools).

#### Prepare su dispositivo {#prepare-your-device}

Asegúrese de que las *Opciones de desarrollador* estén habilitadas (esta pantalla está oculta por defecto) y la *depuración USB* esté activada:

- Navegue a *Ajustes → Acerca del teléfono → Información del software*.
- Toque *Número de compilación* siete veces hasta que una ventana emergente confirme que el modo de desarrollador está activo.
- En las *Opciones de desarrollador*, habilite la *depuración USB*.

Luego, conecte su dispositivo a su estación de trabajo a través de USB. Si es la primera vez que se conecta, aparecerá una ventana emergente pidiendo permiso para permitir la depuración.

#### Generar informe de errores {#generate-bug-report}

1. Abra una terminal de línea de comandos. En Mac o Linux, use la aplicación *Terminal*, y en Windows, use la *Línea de comandos*.
2. Navegue a la carpeta de herramientas de la plataforma donde se encuentra ADB usando el comando *cd* (por ejemplo, ‘cd /Users/Username/Downloads/Tools’).
3. Genere el informe de errores:
   - En Mac: ```adb bugreport```
   - En Windows: ```adb.exe bugreport```
4. Espere unos minutos para que se genere el informe. El archivo resultante se guardará en la carpeta de herramientas de la plataforma.
5. Descomprima el archivo.
6. Busque la carpeta *tombstones* con archivos como *tombstone_00*, *tombstone_01* y similares.
7. Envíe los archivos tombstone a `support@osmand.net`.

<!--
* Open the terminal and call the command:  
```adb bugreport ./output.zip```  
where output.zip is the name of the result file  

* Unzip the result file:  
```unzip file.zip -d destination_folder```  

* Find tombstones folder:  
```cd FS/data/tombstones```
Where you find files like  -->

### Usando dispositivos rooteados o el emulador de Android Studio {#using-rooted-devices-or-android-studio-emulator}

- Con acceso root a su dispositivo, puede abrir directamente la carpeta */data/tombstones*.  

- En Android Studio, use el emulador para navegar al *Explorador de archivos del dispositivo* y encontrar la carpeta /data/tombstones. Dentro, encontrará archivos con nombres como *tombstone_00*, *tombstone_01* y otros. Descargue estos archivos y envíalos a `support@osmand.net`.

Para obtener más detalles sobre los informes de errores, consulte la [documentación de Android](https://developer.android.com/studio/debug/bug-report).