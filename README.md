# Servicio de tareas

Autor: Francisco Emmanuel Fuentes Perez

## Instalar y correr

    npm install
    npm run dev

## Rutas

- GET /tareas
- GET /tareas/:id
- POST /tareas  (body: {"titulo": "texto"})
- PATCH /tareas/:id  (body: {"titulo": "texto", "completada": true})
- DELETE /tareas/:id
