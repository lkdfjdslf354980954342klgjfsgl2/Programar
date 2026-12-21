# Proyecto integrador: tareas con Flask y SQLite

Este backend es un laboratorio educativo local. Incluye operaciones CRUD, JSON, validación en el servidor y consultas SQL parametrizadas.

## Requisitos

- Computadora con Python 3.10 o posterior.
- Conexión a Internet solo para instalar Flask la primera vez.

## Preparación

Desde una terminal, entra en la carpeta `backend`:

```bash
python -m venv .venv
```

Activa el entorno:

- Windows: `.venv\\Scripts\\activate`
- macOS/Linux: `source .venv/bin/activate`

Instala la dependencia e inicia:

```bash
python -m pip install -r requirements.txt
python app.py
```

Abre `http://127.0.0.1:5000`. La base `tasks.db` se crea automáticamente al iniciar. No compartas el servidor de desarrollo en Internet.

## API disponible

| Método | Ruta | Propósito |
|---|---|---|
| GET | /api/tasks | Listar tareas |
| POST | /api/tasks | Crear tarea con JSON `{"title":"Estudiar lógica"}` |
| PUT | /api/tasks/1 | Reemplazar título y estado |
| DELETE | /api/tasks/1 | Eliminar una tarea |

Los identificadores son enteros. Las rutas devuelven JSON y códigos HTTP apropiados (201 al crear, 400 para entradas inválidas, 404 si no existe).

## Ideas para experimentar

1. Añade un filtro para mostrar tareas terminadas.
2. Diseña una tabla `categories` y una relación mediante FOREIGN KEY.
3. Añade una ruta GET para consultar una tarea por ID.
4. Escribe pruebas automáticas para título vacío, título demasiado largo e ID inexistente.
5. Explica por qué cada consulta usa `?` y parámetros en vez de concatenar texto.

## Límites importantes

- Es un proyecto de práctica, no un servicio listo para producción.
- No incluye cuentas, autenticación, autorización, HTTPS, copias de seguridad ni despliegue.
- La base SQLite vive en esta computadora y no se sincroniza con GitHub Pages ni con otros dispositivos.
- El servidor integrado de Flask con `debug=True` es únicamente para desarrollo local. No lo expongas a Internet.
- No guardes información personal o sensible en este ejercicio.
