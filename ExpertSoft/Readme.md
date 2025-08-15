# Proyecto ExpertSoft

## Descripcion

ExpertSoft es una aplicacion web diseñada para gestionar y practicar conceptos relacionados con bases de datos, brindando tanto un backend robusto como un frontend interactivo. El proyecto permite registrar clientes, practicar consultas y gestionar datos desde una interfaz moderna

---

## Aprendizajes y Objetivos

-   Arquitectura Full Stack (Node.js + JavaScript, HTML, databases)
-   Consumo y desarrollo de API REST
-   Manejo de rutas y componentes en backend
-   Persistencia de datos y almacenamiento en frontend y backend
-   Validacion de formularios y sesiones
-   Buenas practicas de desarrollo en JavaScript
-   Interaccion entre frontend y backend
-   Entendimiento de la estructura de un proyecto con bases de datos
---

## Estructura del Proyecto

```
simulacro-db/
├── back/
│   ├── node_modules/
│   ├── uploads/
│   ├── routes/
│   │   ├── citas.js
│   │   ├── consultas.js
│   │   ├── pacientes.js
│   │   └── router.js
│   ├── package.json
│   ├── package-lock.json
│   ├── .env
│   ├── .gitignore
│   ├── db.js
│   └── index.js
├── front/
│   ├── routes/
│   │   ├── views/
│   │   │   ├── router.js
│   │   ├── index.js
│   │   ├── main.js
│   │   ├── .gitignore
│   │   ├── package-lock.json
│   │   └── package.json
│   ├── js/
│   │   ├── home.js
│   │   ├── login.js
│   │   └── services.js
│   └── 
└── README.md
```

**Principales archivos y carpetas:**

-   `Back/`: Backend Node.js, rutas, logica API y dependencias.
-   `Front/views/`: Vistas HTML principales (dashboard).
-   `Front/js/`: Logica de frontend, control de temas y scripts de interaccion.
-   `Front/index.html`: Punto de entrada para el frontend.
-   `package.json`: Dependencias y scripts del proyecto.
-   `README.md`: Documentacion del proyecto.

---

## Funcionalidades

-   [x] Practica de consultas y operaciones sobre datos
-   [x] Vistas de los datos de la base de datos
-   [x] Interfaz interactiva y responsiva
-   [x] Validacion y gestion de formularios
-   [x] Separacion clara entre frontend y backend

---

## Como ejecutar el backend y el frontend desde Visual Studio Code

### 1. Clonar el repositorio

```bash
git clone https://github.com/IsabellaPulgarin/Prueba_modulo4
cd ExpertSoft
```

### 2. Ejecutar el Backend (Node.js) en Visual Studio Code

1. Abre Visual Studio Code.
2. Haz clic en `Archivo > Abrir carpeta...` y selecciona la carpeta `ExpertSoft`.
3. Abre la terminal integrada (`Ctrl + ñ` o `Terminal > Nueva terminal`).
4. Cambia al directorio del backend:
    ```bash
    cd back
    ```
5. Instala las dependencias:
    ```bash
    npm install
    ```
6. Inicia el servidor backend:
    ```bash
    npm start
    ```
    El backend se ejecutara normalmente en `http://localhost:3000`.

### 3. Ejecutar el Frontend en Visual Studio Code

1. Abre una nueva terminal integrada en Visual Studio Code.
2. Cambia al directorio `public` donde esta el archivo principal del frontend:
    ```bash
    cd ../public
    ```
3. Para evitar problemas de rutas, se recomienda usar una extension como **Live Server**:
    - Instala la extension **Live Server** desde el marketplace de VS Code.
    - Haz clic derecho sobre `index.html` y selecciona `Open with Live Server`.
    - Esto abrira tu aplicacion en el navegador, normalmente en `http://127.0.0.1:5500/public/index.html` o similar.

---

## Como es la interfaz del frontend

La interfaz de ExpertSoft es intuitiva, moderna y responsiva, permitiendo una facil navegacion y practica. Incluye:

-   **Panel principal:** Tras iniciar sesion, accedes a una pantalla donde puedes practicar consultas, ver datos de ejemplo y gestionar tu cuenta.
-   **Validacion visual:** Los formularios muestran mensajes claros de error/success.


## Instrucciones para el Profesor

1. Abrir `public/index.html` en el navegador (recomendado con Live Server en VS Code).
2. Interactuar con la app  consultas.
3. Verificar almacenamiento de datos en la base de datos y comunicacion con backend.
4. Revisar el codigo fuente en los archivos principales.
5. Consultar comentarios y documentacion dentro del codigo para detalles de implementacion.

---

## Tecnologias usadas

-   **Frontend**:
    -   HTML5
    -   JavaScript 
    -   Estilos bootstrap
-   **Backend**:
    -   Node.js
    -   Express
    -   Mysql
-   **Otras dependencias**:
    -   npm (gestion de paquetes)
    -   Librerias auxiliares incluidas en `package.json` como `mysql2` `cors`, `csv-parser`, `dotenv`,`nodemon`,`multer` etc.
---

## Autor

**Isabella Pulgarin Muñoz**  
[GitHub](https://github.com/IsabellaPulgarin)

---

