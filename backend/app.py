from pathlib import Path
import sqlite3
from flask import Flask, jsonify, request, send_from_directory

ROOT = Path(__file__).resolve().parent
DB_PATH = ROOT / "tasks.db"
app = Flask(__name__, static_folder="static")

def connect_db():
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    return connection

def init_db():
    with connect_db() as db:
        db.execute("""
            CREATE TABLE IF NOT EXISTS tasks (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL CHECK(length(title) BETWEEN 1 AND 120),
                done INTEGER NOT NULL DEFAULT 0 CHECK(done IN (0, 1)),
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            )
        """)

def task_dict(row):
    return {"id": row["id"], "title": row["title"],
            "done": bool(row["done"]), "created_at": row["created_at"]}

@app.get("/")
def home():
    return send_from_directory(app.static_folder, "index.html")

@app.get("/api/tasks")
def list_tasks():
    with connect_db() as db:
        rows = db.execute(
            "SELECT id, title, done, created_at FROM tasks ORDER BY id DESC"
        ).fetchall()
    return jsonify([task_dict(row) for row in rows])

@app.post("/api/tasks")
def create_task():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify(error="Se esperaba un objeto JSON."), 400
    title = data.get("title")
    if not isinstance(title, str):
        return jsonify(error="El título debe ser texto."), 400
    title = title.strip()
    if not title or len(title) > 120:
        return jsonify(error="El título debe tener entre 1 y 120 caracteres."), 400
    with connect_db() as db:
        cursor = db.execute("INSERT INTO tasks (title) VALUES (?)", (title,))
        row = db.execute(
            "SELECT id, title, done, created_at FROM tasks WHERE id = ?",
            (cursor.lastrowid,)
        ).fetchone()
    return jsonify(task_dict(row)), 201

@app.put("/api/tasks/<int:task_id>")
def update_task(task_id):
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify(error="Se esperaba un objeto JSON."), 400
    title = data.get("title")
    done = data.get("done")
    if not isinstance(title, str) or not title.strip() or len(title.strip()) > 120:
        return jsonify(error="El título debe tener entre 1 y 120 caracteres."), 400
    if not isinstance(done, bool):
        return jsonify(error="done debe ser true o false."), 400
    with connect_db() as db:
        cursor = db.execute(
            "UPDATE tasks SET title = ?, done = ? WHERE id = ?",
            (title.strip(), int(done), task_id)
        )
        if cursor.rowcount == 0:
            return jsonify(error="Tarea no encontrada."), 404
        row = db.execute(
            "SELECT id, title, done, created_at FROM tasks WHERE id = ?",
            (task_id,)
        ).fetchone()
    return jsonify(task_dict(row))

@app.delete("/api/tasks/<int:task_id>")
def delete_task(task_id):
    with connect_db() as db:
        cursor = db.execute("DELETE FROM tasks WHERE id = ?", (task_id,))
    if cursor.rowcount == 0:
        return jsonify(error="Tarea no encontrada."), 404
    return jsonify(message="Tarea eliminada.", id=task_id)

@app.errorhandler(404)
def not_found(_error):
    return jsonify(error="Ruta o recurso no encontrado."), 404

if __name__ == "__main__":
    init_db()
    # Solo para desarrollo local. No usar el servidor integrado de Flask en producción.
    app.run(host="127.0.0.1", port=5000, debug=True)
