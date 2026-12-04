# Práctica Final DevOps — CI/CD con GitHub Actions

Aplicación web desarrollada en **Node.js + Express** con pruebas unitarias nativas (`node:test`), contenerizada con **Docker**, publicada automáticamente en **Docker Hub** mediante **GitHub Actions** y desplegada en producción en **Render**.

## Enlaces del Proyecto

- **Aplicación en Producción (Render):** https://practica-final-devops-latest-876x.onrender.com
- **Repositorio de Código (GitHub):** https://github.com/francielgod/practica-final-devops-cicd
- **Imagen Contenerizada (Docker Hub):** https://hub.docker.com/r/francielbeltre/practica-final-devops

## Estructura del Proyecto

- `.github/workflows/ci-cd.yml`: flujo de integración y entrega continua (CI/CD) con GitHub Actions.
- `test/app.test.js`: pruebas unitarias y de integración HTTP usando `node:test` y `node:assert/strict`.
- `.gitignore`: exclusión de dependencias locales (`node_modules/`), registros y variables de entorno.
- `Dockerfile`: construcción de la imagen basada en `node:22-alpine` ejecutada bajo el usuario sin privilegios `node`.
- `package.json`: metadatos, scripts de ejecución/pruebas y dependencias (`express`).
- `server.js`: servidor HTTP con vista principal en HTML, API JSON y endpoint de salud.
- `README.md`: documentación técnica y guía de ejecución del proyecto.

## Endpoints Disponibles

| Ruta | Método | Descripción |
| :--- | :--- | :--- |
| `/` | `GET` | Renderiza la interfaz web principal en HTML con la versión activa del servicio. |
| `/api` | `GET` | Devuelve una respuesta JSON con el mensaje, la versión y la marca de tiempo ISO. |
| `/health` | `GET` | Endpoint de verificación de estado (`{"status": "ok"}`) para monitoreo. |

## Requisitos Previos

- **Node.js** v20 o superior (para ejecución y pruebas locales sin contenedor)
- **Docker** / Docker Desktop (para construir y ejecutar la imagen)
- Cuentas en **GitHub**, **Docker Hub** y **Render** (para replicar el flujo CI/CD)

## Ejecución Local y Pruebas

### Opción 1: Con Node.js

```bash
git clone [https://github.com/francielgod/practica-final-devops-cicd.git](https://github.com/francielgod/practica-final-devops-cicd.git)
cd practica-final-devops-cicd
npm install
npm test
npm start
```

Abre en tu navegador: `http://localhost:3000`

### Opción 2: Descargando la imagen desde Docker Hub

```bash
docker pull francielbeltre/practica-final-devops:latest
docker run --rm -p 3000:3000 francielbeltre/practica-final-devops:latest
```

### Opción 3: Construyendo la imagen localmente con Docker

```bash
docker build -t francielbeltre/practica-final-devops:latest .
docker run --rm -p 3000:3000 francielbeltre/practica-final-devops:latest
```

## Variables de Entorno

| Variable | Valor por defecto | Descripción |
| :--- | :--- | :--- |
| `PORT` | `3000` | Puerto HTTP en el que escucha el servidor Express. |
| `APP_VERSION` | `1.0.0` | Versión mostrada tanto en la vista HTML como en `/api`. |
| `NODE_ENV` | `production` | Entorno de ejecución configurado dentro del contenedor. |

## Automatización CI/CD (GitHub Actions)

Cada `push` a la rama `main` dispara automáticamente el flujo definido en `.github/workflows/ci-cd.yml`:

1. **Checkout del código** del repositorio mediante `actions/checkout@v4`.
2. **Instalación limpia de dependencias** con `npm ci` sobre Node.js 22.
3. **Ejecución de pruebas unitarias** con `npm test` (`node --test`).
4. **Construcción y publicación en Docker Hub** mediante `docker/build-push-action@v6` bajo las etiquetas `:latest` y `:${{ github.sha }}`.
5. **Despliegue continuo en Render** invocando la API oficial mediante `POST /v1/services/{RENDER_SERVICE_ID}/deploys`.

### Secrets requeridos en GitHub

Para replicar el pipeline en un repositorio propio, configura en **Settings > Secrets and variables > Actions**:

- `DOCKERHUB_USERNAME`: usuario de Docker Hub (`francielbeltre`).
- `DOCKERHUB_TOKEN`: Personal Access Token con permisos `Read, Write, Delete`.
- `RENDER_API_KEY`: clave de API generada en Render.
- `RENDER_SERVICE_ID`: identificador del servicio web en Render (`srv-...`).

## Autor

**Franciel Antonio Beltré Rodríguez**