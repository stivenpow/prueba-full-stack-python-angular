# 📝 Task Management System (FastAPI + Angular)

Este proyecto es una aplicación de gestión de tareas de ciclo completo que permite realizar operaciones CRUD (Crear, Leer, Actualizar y Eliminar) con una interfaz moderna y reactiva.

### 🚀 Tecnologías Utilizadas

Backend:

- FastAPI (Python 3.10+), SQLAlchemy, MySQL.

Frontend:

- Angular 16+

- RxJS: Gestión de estado reactivo mediante Observables y Subjects.

- Estrategia OnPush: Optimización del ciclo de vida de detección de cambios.

- Reactive Forms: Manejo robusto de validaciones de formularios.
- Estilos CSS.

### Requisitos Previos

- Python instalado.
- Node.js y Angular CLI
  `(npm install -g @angular/cli).`

## Files:

- `app/main.py` - FastAPI app and endpoints
- `app/database.py` - SQLAlchemy engine & session
- `app/models.py` - ORM model for `tasks` table
- `app/crud.py` - CRUD helpers
- `app/schemas.py` - Pydantic schemas

## Modelo de Datos (Task)

La aplicación utiliza la siguiente estructura:

- **id**: Identificador único (auto-incremental).
- **title**: Título de la tarea (**Requerido**).
- **description**: Descripción de la tarea (Opcional).
- **completed**: Estado de completado (Boolean, default: `false`).
- **created_at**: Fecha de creación automática.
- **updated_at**: Fecha de última actualización automática.

## Base de Datos

- **MySQL**: Requiere una base de datos llamada `todo_db`.
- **Credenciales**: Usuario `root` / Contraseña `` (por defecto).

## Instalación y Ejecución

1. **Instalar dependencias**:
   Crea un entorno virtual e instala las dependencias:

```Bash
python -m venv venv
source venv/bin/activate # En Windows: venv\Scripts\activate
```

```bash
python -m pip install -r requirements.txt
```

Variables de entorno (Opcional):

```Bash
export DB_USER=root
export DB_PASS=
export DB_HOST=localhost
export DB_NAME=todo_db
```

Ejecutar la API:

```Bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## 📑 Endpoints de la API (Métodos)

El backend expone los siguientes métodos para interactuar con las tareas:

| Método |  Endpoint   |                                                    Descripción |
| :----- | :---------: | -------------------------------------------------------------: |
| GET    |   /tasks    |  Obtiene la lista de todas las tareas (ordenadas por ID desc). |
| POST   |   /tasks    |             Crea una nueva tarea enviando title y description. |
| PUT    | /tasks/{id} | Actualiza una tarea (título, descripción o estado completado). |
| DELETE | /tasks/{id} |                             Elimina permanentemente una tarea. |

## Ejemplos de uso (API)

A continuación, los comandos actualizados para interactuar con la nueva estructura de datos:

1. Crear una tarea (POST)
   Nota: El campo title es obligatorio.

```Bash

curl -X POST '[http://127.0.0.1:8000/tasks](http://127.0.0.1:8000/tasks)' \
     -H 'Content-Type: application/json' \
     -d '{"title": "Aprender FastAPI", "description": "Seguir el tutorial de CRUD"}'
```

1. Listar todas las tareas (GET)

```Bash

curl -X 'GET' \
  'http://127.0.0.1:8000/tasks?skip=0&limit=100' \
  -H 'accept: application/json'
```

3. Obtener una tarea específica (GET)

```Bash
curl -X 'GET' \
  'http://127.0.0.1:8000/tasks/1' \
  -H 'accept: application/json'
```

4. Actualizar una tarea (PUT)
   Nota: Puedes marcarla como completada usando el nuevo campo completed.

```Bash

curl -X PUT '[http://127.0.0.1:8000/tasks/1](http://127.0.0.1:8000/tasks/1)' \
     -H 'Content-Type: application/json' \
     -d '{"completed": true, "title": "Aprender FastAPI (Actualizado)"}'
```

5. Eliminar una tarea (DELETE)

```Bash

curl -X 'DELETE' \
  'http://127.0.0.1:8000/tasks/1' \
  -H 'accept: application/json'
```

## Frontend (Angular)

Para ejecutar la interfaz gráfica:

```Bash
cd frontend
npm install
ng serve
```

Por defecto, la aplicación estará disponible en http://localhost:4200.

La API debe estar corriendo en el puerto 8000 para que el frontend pueda conectarse.
y el Servidor MySQL corriendo.

1. Frontend (Angular)Navega a la carpeta del frontend:

   ```Bash
   cd frontend
   ```

   Instala las dependencias de Node:

   ```Bash
   npm install
   ```

   Inicia la aplicación:

   ```Bash
   ng serve
   ```

   Abre tu navegador en http://localhost:4200.

## 🛠️ Implementación Técnica

1. Estrategia de Detección de Cambios: OnPush
   Se ha configurado el componente con ChangeDetectionStrategy.OnPush. Esto significa que Angular no realizará verificaciones automáticas en cada evento del navegador, reduciendo drásticamente el uso de CPU. El componente solo se actualiza cuando:

   Se emite un nuevo valor a través del pipe async.

   Ocurre un evento dentro del componente (clics, envíos de formulario).

2. Gestión de Estado con RxJS
   El uso de RxJS permite que el estado sea predecible. Cada cambio en las tareas es una nueva emisión en el flujo de datos.
   En lugar de mutar arrays directamente, utilizamos un BehaviorSubject para mantener la "fuente de verdad" de las tareas:

   Inmutabilidad: Cada actualización (crear, editar, borrar) genera una nueva referencia del array usando operadores como .map() y .filter(), notificando así a la estrategia OnPush que los datos han cambiado.

   BehaviorSubject: Garantiza que los suscriptores siempre reciban el último estado de la lista de tareas al cargar el componente.

3. Reactividad en la Plantilla: Pipe async
   La integración entre la lógica de TypeScript y el HTML se realiza mediante el pipe async:

   Suscripción Automática: No es necesario llamar a .subscribe() manualmente en la mayoría de los casos, evitando fugas de memoria.

   Limpieza de Recursos: El pipe cancela la suscripción automáticamente cuando el componente se destruye.

## ✨ Funcionalidades del Frontend

- Listado Reactivo: Uso de RxJs(Reactive extension Java Scritp) y pipe async para asegurar que la vista se actualice sin recargar la página.
- Creación de Tareas: Validación de longitud mínima y persistencia reactiva.(mínimo 3 caracteres para el título).

- Edición en Tiempo Real: Modo de edición en línea (inline editing) gestionado por IDs.

- Cambio de Estado: Marcado de tareas completadas (tachado visual) con actualización visual inmediata.

- Eliminación: Filtrado reactivo del flujo de datos tras la confirmación.
- Confirmación de Eliminación: Prevención de borrados accidentales mediante alertas de confirmación.

### ⚠️ Notas de Configuración (CORS)

Para que el Frontend se comunique con el Backend, asegúrate de que el archivo main.py tenga configurado el Middleware de CORS:

```Python
app.add_middleware(
 CORSMiddleware,
 allow_origins=["http://localhost:4200"],# o allow_origins=["*"] para fases desarrollo.
 allow_methods=["*"],
 allow_headers=["*"],
 )
```
