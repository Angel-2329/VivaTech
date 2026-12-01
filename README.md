<div align="center">

<img src="docs/img/banner.svg" alt="Viva Tech: alfabetización digital para personas adultas. Banca móvil y pagos digitales, paso a paso y sin miedo." width="100%">

<br>

[![Plataforma en línea](https://img.shields.io/badge/Plataforma-vivatech.proyectos--ito.lat-006194?style=for-the-badge&labelColor=001d31)](https://vivatech.proyectos-ito.lat)

![React](https://img.shields.io/badge/React-19-004870?logo=react&logoColor=93ccff&labelColor=001d31)
![Vite](https://img.shields.io/badge/Vite-8-004870?logo=vite&logoColor=93ccff&labelColor=001d31)
![Node.js](https://img.shields.io/badge/Node.js-24-004870?logo=nodedotjs&logoColor=93ccff&labelColor=001d31)
![Express](https://img.shields.io/badge/Express-5-004870?logo=express&logoColor=93ccff&labelColor=001d31)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18-004870?logo=postgresql&logoColor=93ccff&labelColor=001d31)
![Firebase](https://img.shields.io/badge/Firebase-Authentication-004870?logo=firebase&logoColor=93ccff&labelColor=001d31)
![Nginx](https://img.shields.io/badge/Nginx-HTTPS-004870?logo=nginx&logoColor=93ccff&labelColor=001d31)
![Ubuntu](https://img.shields.io/badge/Ubuntu-24.04-004870?logo=ubuntu&logoColor=93ccff&labelColor=001d31)

</div>

---

<table>
  <tr><td><b>Institución</b></td><td>Tecnológico Nacional de México, Instituto Tecnológico de Oaxaca</td></tr>
  <tr><td><b>Carrera</b></td><td>Ingeniería en Sistemas Computacionales</td></tr>
  <tr><td><b>Materia</b></td><td>Gestión de Proyectos de Software (SCG-1009)</td></tr>
  <tr><td><b>Docente</b></td><td>Martinez Nieto Adelina</td></tr>
  <tr><td><b>Equipo</b></td><td>Equipo 7, grupo 8SC</td></tr>
  <tr><td><b>Integrantes</b></td><td>Mendez Garcia Angel De Jesus · Mendoza Jimenez Melody Nathalie</td></tr>
  <tr><td><b>Periodo</b></td><td>12 de octubre al 30 de noviembre de 2026</td></tr>
</table>

## Contenido

<table>
  <tr>
    <td valign="top">
      <b>Proyecto</b><br>
      1. <a href="#descripción">Descripción</a><br>
      2. <a href="#funcionalidades">Funcionalidades</a><br>
      3. <a href="#capturas-de-pantalla">Capturas de pantalla</a><br>
      4. <a href="#recorrido-de-un-estudiante">Recorrido de un estudiante</a>
    </td>
    <td valign="top">
      <b>Parte técnica</b><br>
      5. <a href="#arquitectura">Arquitectura</a><br>
      6. <a href="#tecnologías">Tecnologías</a><br>
      7. <a href="#estructura-del-repositorio">Estructura del repositorio</a><br>
      8. <a href="#instalación-local">Instalación local</a><br>
      9. <a href="#despliegue">Despliegue</a><br>
      10. <a href="#api">API</a>
    </td>
    <td valign="top">
      <b>Calidad y cierre</b><br>
      11. <a href="#seguridad-y-privacidad">Seguridad y privacidad</a><br>
      12. <a href="#accesibilidad">Accesibilidad</a><br>
      13. <a href="#pruebas">Pruebas</a><br>
      14. <a href="#metodología-y-flujo-de-trabajo">Metodología y flujo de trabajo</a><br>
      15. <a href="#limitaciones-conocidas">Limitaciones conocidas</a><br>
      16. <a href="#documentación">Documentación</a><br>
      17. <a href="#equipo">Equipo</a> · <a href="#licencia">Licencia</a>
    </td>
  </tr>
</table>

## Descripción

Muchas personas adultas evitan la aplicación de su banco o los pagos en línea por miedo a equivocarse o a caer en un fraude. Viva Tech les ofrece un lugar seguro para practicar: cursos divididos en lecciones de menos de 15 minutos, con explicaciones sencillas y prácticas en un celular simulado de un banco ficticio. En ninguna práctica se usan datos bancarios reales ni dinero. Los requerimientos parten de una encuesta aplicada a 102 personas.

La plataforma también da a las maestras y los maestros las herramientas para acompañar a sus grupos: ven el avance de cada estudiante y crean sus propios cursos sin programar. Un administrador gestiona las cuentas, los grupos, las categorías y los permisos.

> **Nota. Público objetivo.** Personas adultas de 30 a 50 años que trabajan en el centro del estado de Oaxaca y que usan principalmente el celular para conectarse. Por eso la plataforma está pensada primero para pantallas de teléfono.

**Objetivo general.** Desarrollar una plataforma web accesible que permita a personas adultas adquirir habilidades básicas de banca móvil y pagos digitales mediante lecciones cortas y prácticas guiadas, con seguimiento de su avance por parte de sus maestros.

**Contenido publicado.** La carga inicial incluye 4 cursos con 15 lecciones y 82 pasos en dos categorías: *Banca móvil* y *Pagos digitales*. Algunos de ellos son *Tu banco en el celular, sin miedo* y *Paga la luz y el agua desde tu celular*.

<p align="center">
  <img src="docs/img/cifras.svg" alt="Viva Tech en cifras: 102 personas encuestadas, 4 cursos iniciales, 15 lecciones, 82 pasos guiados y 3 roles con cuenta." width="100%">
</p>

## Funcionalidades

### Por rol

| Rol | Funciones |
|---|---|
| **Estudiante** | Entrar con su número de celular, tomar cursos publicados, avanzar por lecciones y pasos con guardado automático, retomar donde se quedó, repasar cursos terminados, obtener certificados con folio y código QR, imprimirlos y compartirlos en LinkedIn. |
| **Maestra o maestro** | Crear y administrar sus grupos, agregar y retirar estudiantes, consultar el avance y la última actividad de cada uno, y crear cursos con el editor de contenido. |
| **Administrador** | Todo lo anterior sobre cualquier grupo y curso, además de cambiar roles, desactivar cuentas, cambiar el número de celular de una cuenta, asignar maestros a grupos, administrar categorías, mover cursos y dar permisos de edición. Consulta el resumen y el progreso general. |
| **Público sin cuenta** | Verificar la autenticidad de un certificado con su código o escaneando el QR. |

### Principales características

- **Acceso sin contraseñas.** Número de celular, código de un solo uso por SMS y reCAPTCHA, con Firebase Authentication.
- **Lecciones con tres tipos de paso.** Lectura (texto, ícono, lista, aviso y video de YouTube), *Toca el botón correcto* en un celular simulado y *Elige la respuesta correcta*. Cada práctica da una pista cuando la persona se equivoca.
- **Editor de contenido.** Cursos, lecciones y pasos con vista previa, reordenamiento, validación de reglas de publicación (de 3 a 8 pasos y al menos una práctica por lección), fecha de cierre, regreso a borrador y retiro de cursos conservando el historial de los estudiantes.
- **Certificados verificables.** Folio único, duración, lecciones completadas y código QR que abre una página pública de verificación.
- **Seguimiento.** Avance por grupo y progreso general, sin duplicar finalizaciones de estudiantes que pertenecen a varios grupos.
- **Perfil.** Foto de perfil con acceso restringido, corrección de nombre y apodo, y cambio del propio número con confirmación por SMS.
- **Accesibilidad.** Tres tamaños de letra, diseño adaptable desde 320 px, navegación con teclado y textos en lenguaje claro.
- **Aplicación instalable.** Manifiesto web, íconos y aviso sin conexión.

## Capturas de pantalla

Capturas tomadas de la versión en producción. Los nombres que aparecen son de cuentas de prueba del equipo.

<table>
  <tr>
    <td width="50%" valign="top">
      <h4 align="center">Figura 1 · Acceso sin contraseñas</h4>
      <img src="docs/capturas/acceso.jpg" alt="Pantalla «Entra a Viva Tech» con el paso 1 de 2: campo para el número de celular con prefijo +52, casilla del Aviso de Privacidad y botón Enviar código por SMS.">
      <p><sub>La persona escribe su número de 10 dígitos, acepta el Aviso de Privacidad y recibe un código de 6 números por SMS. Los dos pasos se muestran arriba para que sepa siempre en qué punto va, y un recuadro al final le recuerda que puede pedir apoyo a su maestra o maestro.</sub></p>
    </td>
    <td width="50%" valign="top">
      <h4 align="center">Figura 2 · Inicio del estudiante</h4>
      <img src="docs/capturas/inicio-estudiante.jpg" alt="Inicio del estudiante con el saludo ¡Hola, Mel!, botón Ver cursos disponibles y tarjetas de Cursos disponibles, Mis cursos, Mis certificados y Mi grupo.">
      <p><sub>Después de entrar, el estudiante ve un saludo con su apodo, un acceso directo para empezar un curso y cuatro tarjetas: cursos disponibles, cursos en curso, certificados obtenidos y su grupo con el nombre de su maestra. Arriba están los botones para reducir o aumentar el tamaño del texto.</sub></p>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h4 align="center">Figura 3 · Práctica en un celular simulado</h4>
      <img src="docs/capturas/leccion-practica.jpg" alt="Paso 3 de 6 de una lección: un celular simulado muestra tres resultados en la tienda de aplicaciones y la indicación de tocar el que sí es del banco.">
      <p><sub>Paso de tipo <i>Toca el botón correcto</i>: la historia de Doña Rosa pide elegir la aplicación oficial del Banco Ejemplo entre tres resultados parecidos, dos de ellos falsos. La franja verde recuerda que es una práctica y no la aplicación real del banco. La barra superior muestra el avance por pasos.</sub></p>
    </td>
    <td valign="top">
      <h4 align="center">Figura 4 · Certificado verificable</h4>
      <img src="docs/capturas/certificado.jpg" alt="Certificado de finalización del curso Tu banco en el celular, sin miedo, con folio VT-2026-000004, lecciones completadas, fechas, sello y código QR.">
      <p><sub>Al terminar todas las lecciones de un curso se genera un certificado con folio único, duración aproximada, lecciones completadas y fechas. El código QR abre la página pública de verificación, que confirma su autenticidad sin mostrar el número de celular.</sub></p>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h4 align="center">Figura 5 · Editor de contenido con vista previa</h4>
      <img src="docs/capturas/editor-vista-previa.jpg" alt="Vista previa de un paso en el editor: celular simulado con la opción Pagar servicios marcada como correcta y el mensaje ¡Muy bien! Ahí se pagan la luz, el agua y el teléfono.">
      <p><sub>Las maestras y los maestros crean lecciones sin programar. Antes de publicar, la vista previa muestra el paso tal como lo verá el alumno, incluida la respuesta a un acierto. El botón <i>Reiniciar vista previa</i> permite probarlo otra vez.</sub></p>
    </td>
    <td valign="top">
      <h4 align="center">Figura 6 · Panel del administrador</h4>
      <img src="docs/capturas/inicio-administrador.jpg" alt="Panel de administración con tarjetas de resumen de estudiantes, maestros, grupos y lecciones, y accesos a Cuentas y roles, Grupos, Progreso general y Contenido.">
      <p><sub>El resumen muestra cuántos estudiantes y maestros hay (activos y desactivados), los grupos y las lecciones publicadas y completadas. Debajo están los accesos a las cuatro áreas de gestión: cuentas y roles, grupos, progreso general y contenido.</sub></p>
    </td>
  </tr>
</table>

## Recorrido de un estudiante

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#cce5ff", "primaryTextColor": "#001d31", "primaryBorderColor": "#006194", "lineColor": "#006194", "fontFamily": "Segoe UI, Arial, sans-serif"}}}%%
flowchart LR
    A["Entra con su<br/>número de celular"] --> B["Elige un curso<br/>disponible"]
    B --> C["Avanza por lecciones<br/>de menos de 15 min"]
    C --> D{"¿Terminó todas<br/>las lecciones?"}
    D -- "No, sigue después" --> C
    D -- "Sí" --> E["Obtiene su certificado<br/>con folio y QR"]
    E --> F["Lo imprime o lo<br/>comparte en LinkedIn"]
```

El avance se guarda en cada paso, así que la persona puede cerrar la página y retomar después en el mismo punto. Su maestra o maestro ve ese avance desde el panel del grupo.

## Arquitectura

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#cce5ff", "primaryTextColor": "#001d31", "primaryBorderColor": "#006194", "lineColor": "#006194", "secondaryColor": "#eaedff", "tertiaryColor": "#f2f3ff", "fontFamily": "Segoe UI, Arial, sans-serif"}}}%%
flowchart LR
    U["Navegador<br/>celular o computadora"]
    FA["Firebase<br/>Authentication"]
    subgraph VPS["Servidor VPS · Ubuntu 24.04"]
        N["Nginx<br/>proxy inverso y TLS"]
        S["Frontend React<br/>archivos estáticos"]
        B["API REST · Node.js + Express<br/>servicio systemd en 127.0.0.1:3000"]
        P[("PostgreSQL 18<br/>solo local")]
        D["Fotos de perfil<br/>disco del servidor"]
    end
    U -- HTTPS --> N
    U -- "SMS y reCAPTCHA" --> FA
    N -- "/" --> S
    N -- "/api" --> B
    B --> P
    B --> D
    B -- "verifica el token" --> FA
```

- El frontend obtiene un token de Firebase al iniciar sesión y lo envía en cada solicitud a la API.
- El backend verifica el token con Firebase Admin SDK. El rol, el estado de la cuenta y los permisos se deciden en el servidor con los datos de PostgreSQL, nunca con lo que envía el navegador.
- El número de celular lo administra Firebase Authentication; no se guarda en la base de datos de la aplicación.
- La página y la API comparten dominio: Nginx entrega el frontend y redirige `/api` al backend, que solo escucha dentro del servidor.

## Tecnologías
| Capa | Tecnología |
|---|---|
| Frontend | React 19, Vite 8, React Router 8, CSS propio basado en un sistema de diseño (`vt-*`), `qrcode.react` |
| Backend | Node.js 24, Express 5, `multer` para la carga de fotos |
| Base de datos | PostgreSQL 18, migraciones con `node-pg-migrate` |
| Autenticación | Firebase Authentication por teléfono (cliente) y Firebase Admin SDK (servidor) |
| Servidor | VPS en DigitalOcean con Ubuntu 24.04, Nginx, systemd y certificado de Let's Encrypt |
| Herramientas | ESLint, pruebas con `node:test`, colección de API en Bruno, GitHub y GitHub Projects |

### Sistema de diseño

La interfaz usa una paleta propia, definida en `frontend/src/styles/viva-tech-design-system.css`, con contrastes revisados para texto sobre fondo claro.

| Muestra | Variable | Uso |
|:---:|---|---|
| ![#004870](https://img.shields.io/badge/-%23004870-004870?style=flat-square) | `--vt-primary` | Azul oscuro: énfasis y estado *hover* |
| ![#006194](https://img.shields.io/badge/-%23006194-006194?style=flat-square) | `--vt-primary-container` | Azul de acción principal (botones) |
| ![#cce5ff](https://img.shields.io/badge/-%23cce5ff-cce5ff?style=flat-square) | `--vt-primary-fixed` | Fondos suaves y paso actual |
| ![#006c4a](https://img.shields.io/badge/-%23006c4a-006c4a?style=flat-square) | `--vt-secondary` | Verde de acierto y avisos de práctica |
| ![#8d4b00](https://img.shields.io/badge/-%238d4b00-8d4b00?style=flat-square) | `--vt-tertiary-container` | Ámbar de certificados y logros |
| ![#131b2e](https://img.shields.io/badge/-%23131b2e-131b2e?style=flat-square) | `--vt-on-surface` | Texto principal (16.9:1 sobre blanco) |

## Estructura del repositorio

```text
VivaTech/
├── frontend/                 Aplicación React
│   ├── public/               Manifiesto, íconos e imágenes públicas
│   └── src/
│       ├── components/       Componentes reutilizables (acceso, lecciones, contenido, grupos…)
│       ├── config/           Configuración de Firebase
│       ├── context/          Sesión y tamaño de texto
│       ├── hooks/
│       ├── pages/            Pantallas por rol (estudiante, maestro, admin, grupos, contenido)
│       ├── services/         Llamadas a la API
│       ├── styles/           Sistema de diseño
│       └── utils/
├── backend/                  API REST
│   ├── data/                 Contenido educativo inicial (JSON)
│   ├── migrations/           9 migraciones de PostgreSQL
│   ├── scripts/              Primer administrador, cargas iniciales y validación de contenido
│   ├── src/
│   │   ├── config/           Base de datos y Firebase Admin
│   │   ├── middlewares/      Autenticación y autorización por rol
│   │   ├── routes/
│   │   └── services/
│   └── test/                 Pruebas automatizadas
├── docs/
│   ├── bruno/VivaTech API/   Colección de solicitudes de la API
│   ├── capturas/             Capturas de este README
│   ├── contenido/            Ejemplos de cursos en JSON
│   └── img/                  Banner y gráficos de este README
└── README.md
```

## Instalación local

### Requisitos

- Node.js 24 y npm.
- PostgreSQL con una base de datos vacía para desarrollo.
- Un proyecto de Firebase con Authentication por teléfono habilitado, una aplicación web registrada y números de prueba configurados.
- Una llave de cuenta de servicio de Firebase, guardada fuera del repositorio (solo para el cambio de teléfono por administrador).

### 1. Clonar e instalar dependencias

El frontend y el backend tienen su propio `package.json`.

```bash
git clone https://github.com/Angel-2329/VivaTech.git
cd VivaTech

cd backend && npm ci
cd ../frontend && npm ci
```

### 2. Variables de entorno

**Backend**: crear `backend/.env` a partir de `backend/.env.example`.

| Variable | Descripción |
|---|---|
| `PORT` | Puerto de la API. Por defecto, `3000`. |
| `NODE_ENV` | `development` o `production`. En producción se desactivan las rutas de diagnóstico. |
| `DATABASE_URL` | Cadena de conexión de PostgreSQL. |
| `FIREBASE_PROJECT_ID` | ID del proyecto de Firebase; debe coincidir con el del frontend. |
| `FRONTEND_ORIGIN` | Origen permitido por CORS, sin `/` final. Ejemplo: `http://localhost:5173`. |
| `FOTOS_DIR` | Ruta absoluta, fuera del repositorio, donde se guardan las fotos de perfil. |
| `GOOGLE_APPLICATION_CREDENTIALS` | Ruta absoluta a la llave de la cuenta de servicio de Firebase. |

**Frontend**: crear `frontend/.env.local` a partir de `frontend/.env.example`.

| Variable | Descripción |
|---|---|
| `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID` | Configuración de la aplicación web de Firebase. |
| `VITE_FIREBASE_AUTH_TESTING` | `true` para usar números de prueba en desarrollo sin reCAPTCHA real. Solo tiene efecto con `npm run dev`. |
| `VITE_API_URL` | URL de la API, incluido `/api`. Ejemplo: `http://localhost:3000/api`. |
| `VITE_URL_PUBLICA` | Origen público HTTPS para el QR y el enlace de LinkedIn. Vacío usa el dominio con el que se abrió la página. |
| `VITE_CAMBIO_TELEFONO` | `false` oculta la opción «Cambiar mi número» de *Mi perfil*. |

> **Advertencia.** Las variables `VITE_*` quedan visibles en el navegador. No coloques ahí llaves privadas. Ningún archivo `.env`, llave de servicio, token o UID real debe subirse al repositorio.

### 3. Base de datos

Desde `backend`:

```bash
npm run migrate:up
```

Se aplican 9 migraciones en orden. `npm run migrate:down` revierte la última y, si es la inicial, borra las tablas: no se usa para arrancar el proyecto ni sobre una base con datos.

### 4. Primer administrador y contenido inicial

1. Inicia el backend y el frontend (paso 5), entra con un número de prueba y registra el nombre.
2. Copia el *User UID* de esa cuenta en Firebase Console (*Authentication* → *Users*).
3. Desde `backend`:

```bash
npm run crear-admin -- "UID_DEL_USUARIO"
npm run cargar-categorias -- "UID_DEL_USUARIO"
npm run cargar-contenido -- "UID_DEL_USUARIO"
```

Las cargas se ejecutan en una transacción y no duplican datos si se repiten.

### 5. Ejecutar

En dos terminales:

```bash
# Terminal 1
cd backend
npm run dev        # API en http://localhost:3000

# Terminal 2
cd frontend
npm run dev        # Aplicación en http://localhost:5173
```

## Despliegue

La versión en producción está en **https://vivatech.proyectos-ito.lat**, en un servidor privado virtual (VPS) de DigitalOcean con Ubuntu 24.04.

| Componente | Configuración |
|---|---|
| Código | Clon del repositorio en `/srv/vivatech/app`, en la rama `main`, propiedad del usuario de sistema `vivatech`. |
| Backend | Servicio de systemd `vivatech-api`, con su propio usuario de sistema sin acceso por consola. Escucha solo en `127.0.0.1:3000` y se reinicia solo si falla o si se reinicia el servidor. |
| Variables | `/etc/vivatech/api.env` para la API y `/etc/vivatech/migraciones.env` para migraciones y scripts, ambas con permisos `0600` y fuera del repositorio. |
| Frontend | Compilación de producción publicada en `/var/www/vivatech`. |
| Nginx | Sirve el frontend, redirige `/api/` a `127.0.0.1:3000`, devuelve `index.html` en las rutas de React Router y limita por IP las solicitudes a la verificación pública de certificados. |
| HTTPS | Certificado de Let's Encrypt con renovación automática (Certbot) y redirección de HTTP a HTTPS. |
| PostgreSQL | Versión 18, solo accesible desde el propio servidor. Dos roles: uno dueño del esquema para migraciones y otro con permisos mínimos para la API. |
| Fotos de perfil | Carpeta `/var/lib/vivatech/fotos`, accesible solo para el servicio de la API. |
| Respaldos | Respaldo diario de la base de datos y de las fotos, con suma de verificación SHA-256. |
| Firewall | UFW con solo SSH, HTTP y HTTPS abiertos; acceso SSH reforzado. |
| Firebase | Dominio de producción agregado en *Authorized domains*. |

Para publicar una versión nueva, en el servidor y después de un respaldo:

```bash
cd /srv/vivatech/app
sudo -u vivatech git pull --ff-only

cd backend
sudo -u vivatech npm ci --omit=dev
sudo -u vivatech env NODE_ENV=production DOTENV_CONFIG_PATH=/etc/vivatech/migraciones.env npm run migrate:up

cd ../frontend
sudo -u vivatech npm ci
sudo -u vivatech npm run build
sudo rsync -a --delete dist/ /var/www/vivatech/

sudo systemctl restart vivatech-api
```

En producción el frontend se compila con `frontend/.env.production.local`, que usa `VITE_API_URL=/api` y no activa el modo de prueba de Firebase, por lo que el reCAPTCHA es real.

> **Consejo.** Antes de cada despliegue se guarda una copia del frontend publicado y un respaldo de la base. Si algo falla, se vuelve al commit anterior, se publica la copia del frontend y se reinicia el servicio; la base solo se restaura si los datos se dañaron.

## API

API REST montada en `/api`. Salvo las rutas públicas, todas requieren el encabezado:

```text
Authorization: Bearer <token de Firebase>
```

| Área | Rutas principales | Acceso |
|---|---|---|
| Diagnóstico | `GET /health` | Público |
| Perfil y foto | `/perfil`, `/perfil/foto`, `/usuarios/:uid/foto` | Persona autenticada (foto ajena: administrador o su maestro) |
| Cursos del estudiante | `/cursos-disponibles`, `/mis-cursos/en-curso`, `/mis-cursos/terminados`, `/mis-grupos` | Estudiante |
| Lecciones y progreso | `GET /lecciones/:id`, `PUT /lecciones/:id/progreso` | Estudiante |
| Certificados | `POST /cursos/:id/certificado`, `GET /mis-certificados` | Estudiante |
| Verificación | `GET /certificados/verificar/:codigo` | Público (con límite de solicitudes por IP) |
| Grupos | `/grupos`, `/grupos/:id/estudiantes`, `/grupos/:id/maestros` | Maestro asignado o administrador; maestros del grupo, solo administrador |
| Contenido | `/contenido`, `/categorias`, `/cursos`, `/lecciones`, `/pasos` | Maestro autor, maestro con permiso o administrador; categorías, solo administrador |
| Administración | `/admin/usuarios`, `/admin/resumen`, `/admin/progreso`, `/admin/cursos/:id/editores` | Administrador |

Los errores tienen un formato común:

```json
{ "ok": false, "mensaje": "Descripción del problema", "codigo": "codigo_opcional" }
```

| HTTP | Significado |
|---|---|
| `400` | Datos inválidos |
| `401` | Sin autenticación o token rechazado |
| `403` | Rol no autorizado, cuenta desactivada o acción no permitida |
| `404` | Recurso inexistente o ajeno |
| `409` | Conflicto: duplicado, curso incompleto o estado que no permite la operación |
| `429` | Demasiadas solicitudes de verificación desde la misma IP |
| `503` | Base de datos, disco o Firebase no disponibles |

Las solicitudes de ejemplo de cada ruta están en la [colección de Bruno](docs/bruno/VivaTech%20API/).

## Seguridad y privacidad

- **Sin contraseñas.** La identidad la verifica Firebase con código SMS y reCAPTCHA; el backend valida el token en cada solicitud.
- **Autorización en el servidor.** Rol, estado y permisos se consultan en PostgreSQL. Una cuenta desactivada recibe `403` aunque tenga un token válido.
- **Datos mínimos.** El número de celular no se guarda en la base de la aplicación. Los cambios de número solo registran los últimos 4 dígitos.
- **Fotos protegidas.** Se validan por su contenido real (JPEG o WebP, hasta 300 KB), se guardan con nombre aleatorio fuera de la carpeta pública y solo las ven la persona, sus maestros y los administradores.
- **Verificación pública acotada.** La página del certificado muestra nombre, curso, lecciones, folio y fechas; nunca el número de celular. Nginx limita las consultas por IP para evitar que se prueben folios de forma masiva.
- **Mínimo privilegio en el servidor.** La API corre con un usuario de sistema propio y se conecta a PostgreSQL con un rol que no puede modificar el esquema.
- **Respuestas privadas** con `Cache-Control: no-store`.
- **Aviso de Privacidad** en `/aviso-de-privacidad`, con los derechos ARCO.

## Accesibilidad

La plataforma se diseñó para personas adultas con poca experiencia digital:

- Botones grandes, textos en lenguaje claro e instrucciones paso a paso.
- Controles para aumentar o reducir el tamaño del texto en tres niveles.
- Diseño adaptable probado desde 320 px de ancho y con zoom del navegador al 200 %.
- Navegación con teclado, foco visible y diálogos que retienen el foco.
- Etiquetas y anuncios para lectores de pantalla, revisados con Narrador de Windows en el flujo de acceso y con NVDA en títulos de página, vistas previas del editor y manejo del foco.
- Colores con contraste revisado para texto normal (ver [Sistema de diseño](#sistema-de-diseño)).

> **Importante.** Estas comprobaciones son parciales; el proyecto no declara conformidad completa con WCAG 2.2 AA.

## Pruebas

| Tipo | Cómo se ejecuta | Alcance |
|---|---|---|
| Automatizadas (backend) | `cd backend && npm test` | 57 archivos con `node:test` y alrededor de 2 900 casos: rutas, servicios, migraciones y scripts, con Firebase y PostgreSQL simulados. |
| Estáticas (frontend) | `cd frontend && npm run lint && npm run build` | ESLint y compilación de producción. |
| API manual | Colección de Bruno en `docs/bruno/VivaTech API/` | Escenarios numerados por área: acceso, grupos, progreso, editor, certificados, permisos, teléfono y fotos. |
| Dispositivos reales | Navegador del celular | Instalación como aplicación, aviso sin conexión y lectura del QR desde otro teléfono, en Android y iPhone. |
| Funcionales | Recorrido en el servidor de producción | Recorrido completo con los tres roles el 29 y 30 de noviembre de 2026, antes de la entrega. |

## Metodología y flujo de trabajo

El proyecto se desarrolló con **Scrum** y un modelo de prototipos, en **cuatro sprints** y una etapa de cierre.

| Sprint | Objetivo | Fechas |
|:---:|---|---|
| **1** | Requerimientos, modelo de datos, repositorio en GitHub y diseño base | 12 al 18 de octubre |
| **2** | Módulo de acceso: número de celular, código SMS, registro y navegación por rol | 21 al 26 de octubre |
| **3** | Paneles del estudiante, el maestro y el administrador: cuentas, grupos y progreso | 26 de octubre al 2 de noviembre |
| **4** | Lecciones, editor de contenido y certificados, más las observaciones de la revisión del 17 de noviembre (permisos de edición, cambio de teléfono y foto de perfil) | 3 al 26 de noviembre |
| **Cierre** | Despliegue final, pruebas de regresión, integración en `main` y documentación | 27 al 30 de noviembre |

Las tareas se registraron en GitHub Projects y cada *pull request* fue revisado por el otro integrante antes de aceptarse.

**Ramas.** Cada cambio se hace en una rama propia (las más recientes usan el prefijo `funcionalidad/`), entra por *pull request* a `frontend` o `backend`, se integra en `integracion` para las pruebas conjuntas y llega a `main` cuando se acepta. `main` contiene la versión entregada y es la que está desplegada.

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#cce5ff", "primaryTextColor": "#001d31", "primaryBorderColor": "#006194", "lineColor": "#006194", "fontFamily": "Segoe UI, Arial, sans-serif"}}}%%
flowchart LR
    F["rama del cambio"] -- "pull request" --> FE["frontend"]
    F -- "pull request" --> BE["backend"]
    FE --> I["integracion<br/>pruebas conjuntas"]
    BE --> I
    I -- "versión aceptada" --> M["main<br/>producción"]
```

## Limitaciones conocidas

- El envío de SMS reales depende del plan de Firebase; para pruebas en clase se usan números ficticios con código fijo.
- La aplicación instalable no guarda contenido para usarse sin internet (no tiene *service worker*).
- El paquete principal de JavaScript supera los 500 kB; Vite muestra un aviso al compilar.
- Los certificados son constancias de participación sin validez oficial.
- Las pruebas de accesibilidad y de carga son parciales; no se hicieron pruebas con usuarios finales a gran escala.

## Documentación

| Documento | Contenido |
|---|---|
| [Ejemplos de contenido](docs/contenido/) | Cursos, lecciones y pasos de ejemplo en formato JSON. |
| [Colección de Bruno](docs/bruno/VivaTech%20API/) | Solicitudes de la API organizadas por área. |

## Equipo

| Integrante | Rol en Scrum | Responsabilidades |
|---|---|---|
| **Mendez Garcia Angel De Jesus** | Product Owner y desarrollador | Requerimientos, backend, base de datos, integración y despliegue. |
| **Mendoza Jimenez Melody Nathalie** | Scrum Master y desarrolladora | Coordinación, diseño de la interfaz, frontend, contenido educativo y manual de usuario. |

## Licencia

Proyecto académico desarrollado en el Instituto Tecnológico de Oaxaca para la materia Gestión de Proyectos de Software. No se distribuye con una licencia de código abierto; para reutilizar el código o el contenido, contacta a los autores.

---

<div align="center">
<sub><b>Viva Tech</b> · Instituto Tecnológico de Oaxaca · Ingeniería en Sistemas Computacionales · 2026</sub>
</div>
