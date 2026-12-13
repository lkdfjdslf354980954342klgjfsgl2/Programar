
programar

Aplicación web interactiva para aprender lógica de programación y memorizar sintaxis con juegos de memoria. Un solo archivo HTML, sin dependencias ni servidor.

Contenido

- 🧠 Lógica — 6 niveles guiados: secuencia, bucles, condiciones, variables, funciones y código real. Cada nivel muestra primero el ejemplo y luego deja practicar con pistas amables (sin castigos).
- 🃏 Memoria — juego de parejas (16 cartas) para 5 temas:
  - JavaScript
  - Python
  - Bases de datos (SQL)
  - Redes
  - Machine learning / IA

El progreso de la lógica y el récord de movimientos de cada tema se guardan en el navegador (localStorage).

Cómo probarla localmente

Descarga `index.html` y ábrelo con doble clic en cualquier navegador moderno.

Publicarla en GitHub Pages

1. En GitHub, crea un repositorio nuevo llamado `programar`, público, y sin marcar “Add a README” (repositorio vacío).
2. Entra al repo → Add file → Upload files → sube `index.html` y este `README.md` → Commit changes.
3. Ve a Settings → Pages:
   - Source: Deploy from a branch
   - Branch: main / (root) → Save
4. Espera 1–2 minutos. Tu app estará en:

```
https://TU-USUARIO.github.io/programar/
```

Alternativa con Git en la terminal

```bash
git init
git add .
git commit -m "app programar: lógica + juegos de memoria"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/programar.git
git push -u origin main
```

(Y luego activa Pages en el paso 3 de arriba.)

Personalizar

Todo está en `index.html`:

- Edita el arreglo `LESSONS` para cambiar los niveles de lógica (formato documentado en el código).
- Edita el objeto `MEM` para añadir temas o parejas al juego de memoria: cada tema tiene 8 pares `[concepto, significado]`.
- Los colores viven en las variables CSS `:root` al inicio del `<style>`.

Hecho con método de aprendizaje sin errores, repasos espaciados y pistas que desaparecen.

Laboratorio avanzado

La aplicación incluye `laboratorio.html`, un recorrido interactivo adicional con ejercicios de lógica (AND/OR/NOT y condiciones anidadas), bucles, listas, algoritmos, SQL y redes. Se accede desde el botón “Abrir laboratorio avanzado” de la pantalla principal. Los resultados y repasos se guardan localmente en el navegador; el calendario propone repasos a 1, 3 y 7 días.


Taller Godot y GDScript

- Abre `godot.html` para practicar variables, condiciones, operadores lógicos, bucles, funciones, nodos y señales.
- El taller incluye seis unidades interactivas con pistas y seguimiento local.
- Se añadió un manifiesto PWA y un service worker para permitir instalación como acceso directo y ofrecer caché para uso sin conexión después de la primera visita.
- Los datos de progreso se guardan en el almacenamiento local de cada navegador/dispositivo; no se sincronizan automáticamente entre dispositivos.
- GitHub Pages publica los archivos estáticos. El simulador didáctico no sustituye al motor Godot ni ejecuta proyectos .godot.
