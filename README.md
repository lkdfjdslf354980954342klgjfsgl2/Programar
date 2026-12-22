# Programar

Aplicación web educativa, ligera y adaptable a móviles para aprender lógica de programación, practicar conceptos técnicos y avanzar hacia el desarrollo de videojuegos con Godot.

## Módulos

- **Gimnasio de memoria** (`memoria.html`): 24 retos de sintaxis de Python, JavaScript y SQL, flashcards, lógica, palacio de memoria y asociaciones numéricas.

- **Aprende lógica** (`index.html`): secuencias, bucles, condiciones, variables, funciones y juegos de memoria.
- **Laboratorio avanzado** (`laboratorio.html`): operadores AND/OR/NOT, condiciones anidadas, bucles, listas, algoritmos, SQL y redes.
- **Taller Godot + GDScript** (`godot.html`): variables, tipos, condicionales, operadores lógicos, bucles, funciones, nodos y señales. Incluye ejemplos y ejercicios interactivos; es un simulador didáctico y no reemplaza el motor Godot.
- **Aplicación instalable (PWA)**: manifiesto, icono y caché offline mediante service worker.


- **Entrenador adaptativo** (`entrenador_adaptativo.html`): 20 retos de respuesta escrita en lógica, algoritmos, SQL, redes, DOM y depuración; pistas bajo demanda, explicación después de responder, selección por área y repasos espaciados guardados localmente.

## Probar la aplicación

La forma más sencilla es abrir el sitio publicado en GitHub Pages. También puedes descargar el código con **Code → Download ZIP**, descomprimirlo y abrir `index.html` en un navegador. Para instalarla como PWA y usar la caché offline, publícala mediante HTTPS; abrir archivos directamente con `file://` no activa el service worker.

## Publicar o actualizar con GitHub Pages

1. Entra al repositorio **Programar**.
2. Abre **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**.
4. Selecciona la rama **main** y la carpeta **/(root)**; pulsa **Save**.
5. Espera a que termine la acción **pages build and deployment**. En la sección Pages aparecerá la dirección pública del sitio.
6. Cada vez que se incorporen cambios a `main`, GitHub Pages volverá a publicar la web automáticamente.

> Los cambios que estén únicamente en una rama o en una Pull Request no aparecen en el sitio público de Pages basado en `main`. Primero hay que revisar y fusionar la Pull Request.

## Instalar en un dispositivo

- **Android (Chrome):** abre la web publicada, toca el menú ⋮ y elige **Instalar aplicación** o **Añadir a pantalla de inicio** (el texto depende del navegador).
- **iPhone/iPad (Safari):** abre la web, toca **Compartir** y luego **Añadir a pantalla de inicio**.
- **Computadora:** en Chrome o Edge, busca el icono de instalación en la barra de direcciones o usa el menú del navegador.

La disponibilidad de instalación depende del navegador y de que el sitio cumpla los requisitos PWA. La primera visita necesita conexión para descargar los archivos; después, el service worker puede servir los recursos guardados cuando no haya conexión.

## Progreso y privacidad

Los ejercicios guardan el progreso en `localStorage` del navegador. Esto significa que:
- El progreso permanece en el mismo navegador y dispositivo.
- No se envía a un servidor ni se sincroniza automáticamente entre dispositivos.
- Borrar los datos del navegador puede borrar el progreso.

Una futura versión puede incorporar cuentas y sincronización, pero eso requiere un backend, autenticación y reglas de privacidad; no se simula con almacenamiento local.

## Estructura

- `index.html`: pantalla principal y juegos.
- `laboratorio.html`: prácticas de programación, bases de datos y redes.
- `godot.html`: ruta de aprendizaje de Godot/GDScript.
- `manifest.webmanifest`: metadatos de instalación.
- `sw.js`: caché de recursos y acceso offline.
- `icon.svg`: icono de la aplicación.

## Mantenimiento y escalabilidad

- Mantener cada módulo separado para que pueda evolucionar sin mezclar toda la lógica.
- Usar nombres de claves de almacenamiento versionados (por ejemplo, `programar_lab_v1`) y migraciones si cambia su estructura.
- Probar en móvil y escritorio después de cada cambio.
- No guardar contraseñas ni datos sensibles en `localStorage`.
- Para futuras funciones multiusuario, sincronización, analítica o contenido remoto, diseñar una API y un backend antes de agregar dependencias.

- **Laboratorio DOM, ciberseguridad e IA** (`dom_ia_ciberseguridad.html`): árbol DOM interactivo, conexión HTML/JavaScript/Python, ciberseguridad defensiva, machine learning e IA responsable.

- **Laboratorio de pensamiento lógico** (`pensamiento_logico.html`): descomposición de problemas, seguimiento de variables, lógica booleana, depuración, diseño de algoritmos y explicación del razonamiento.

- **Lógica de la sintaxis** (`logica_sintaxis.html`): semántica, puntuación, símbolos, acceso a propiedades y métodos, precedencia de operadores y constructor visual de expresiones.

- **Simulador de ejecución** (`simulador_ejecucion.html`): seguimiento paso a paso de variables, condiciones, bucles, llamadas a funciones y listas.

- **Editor visual de sintaxis** (`editor_sintaxis.html`): 10 retos progresivos para corregir paréntesis, comillas, bloques, comparaciones, propiedades, índices, argumentos, llaves, indentación y precedencia. Incluye pistas y explicación de cada respuesta.

- **Constructor visual** (`constructor_visual.html`): permite añadir títulos, textos, botones, campos, tarjetas y listas; editar propiedades, conectar acciones seguras, previsualizar, guardar localmente y exportar un prototipo HTML.

- **Constructor multipantalla** (`apps_multipantalla.html`): diseña varias pantallas, configura navegación entre ellas, crea variables compartidas, prueba acciones y exporta un prototipo HTML autónomo.

- **Estudio de proyectos** (`estudio_proyectos.html`): guía integradora para convertir una idea en una aplicación. Incluye definición del problema, alcance MVP, pantallas, datos, arquitectura, algoritmos, pruebas, publicación y exportación del plano y un prototipo HTML inicial.
- **Datos, formularios y CRUD** (`datos_crud.html`): gestor local de tareas para practicar validación, identificadores, operaciones CRUD, búsqueda, filtros, ordenamiento, exportación JSON y una prueba de dominio. Explica cómo evolucionar de almacenamiento local a API y SQL.

- **API, servidor y bases de datos** (`api_servidor_sql.html`): simulador didáctico de solicitudes HTTP GET/POST/PUT/DELETE, respuestas JSON, códigos HTTP, validación, relaciones SQL y JOIN. Incluye pistas, depuración y prueba de dominio. No se conecta a un servidor real.


- **Proyecto integrador full-stack** (`proyecto_integrador.html`): conecta interfaz, JavaScript, API, Python/Flask y SQLite. Incluye mapa de arquitectura, 8 etapas de progreso, retos con pistas y explicaciones, simulador del recorrido de una petición y plan de estudio de 30 minutos.
- **Backend real de práctica** (`backend/`): API Flask con operaciones CRUD, SQLite, validación en el servidor, respuestas JSON y consultas parametrizadas. Se ejecuta localmente en una computadora; GitHub Pages no ejecuta Python ni aloja la base SQLite. Consulta `backend/README.md` para prepararlo.
