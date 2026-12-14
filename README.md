<div align="center">

<img src="docs/img/banner.svg" alt="Viva Tech: alfabetización digital para personas adultas. Banca móvil y pagos digitales, paso a paso y sin miedo." width="100%">

<br>

[![Plataforma en línea](https://img.shields.io/badge/Plataforma-vivatech.proyectos--ito.lat-006194?style=for-the-badge&labelColor=001d31)](https://vivatech.proyectos-ito.lat)
![Versión](https://img.shields.io/badge/Versión-Expoproyectos_2026-8d4b00?style=for-the-badge&labelColor=001d31)

![React](https://img.shields.io/badge/React-19-004870?logo=react&logoColor=93ccff&labelColor=001d31)
![Vite](https://img.shields.io/badge/Vite-8-004870?logo=vite&logoColor=93ccff&labelColor=001d31)
![Node.js](https://img.shields.io/badge/Node.js-24-004870?logo=nodedotjs&logoColor=93ccff&labelColor=001d31)
![Express](https://img.shields.io/badge/Express-5-004870?logo=express&logoColor=93ccff&labelColor=001d31)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18-004870?logo=postgresql&logoColor=93ccff&labelColor=001d31)
![Firebase](https://img.shields.io/badge/Firebase-Authentication-004870?logo=firebase&logoColor=93ccff&labelColor=001d31)
![WhatsApp](https://img.shields.io/badge/WhatsApp-Cloud_API-004870?logo=whatsapp&logoColor=93ccff&labelColor=001d31)
![Nginx](https://img.shields.io/badge/Nginx-HTTPS-004870?logo=nginx&logoColor=93ccff&labelColor=001d31)
![Ubuntu](https://img.shields.io/badge/Ubuntu-24.04-004870?logo=ubuntu&logoColor=93ccff&labelColor=001d31)
![Pruebas](https://img.shields.io/badge/Pruebas-2%20961%20aprobadas-006c4a?labelColor=001d31)

<a href="https://vivatech.proyectos-ito.lat"><img src="https://img.shields.io/badge/Ver_la_plataforma-006194?style=for-the-badge" alt="Ver la plataforma"></a>
<a href="#novedades"><img src="https://img.shields.io/badge/Novedades-8d4b00?style=for-the-badge" alt="Novedades"></a>
<a href="#instalacion-local"><img src="https://img.shields.io/badge/Instalación_local-006c4a?style=for-the-badge" alt="Instalación local"></a>
<a href="#api"><img src="https://img.shields.io/badge/API-004870?style=for-the-badge" alt="API"></a>

</div>

---

<table>
  <tr><td><b>Institución</b></td><td>Tecnológico Nacional de México, Instituto Tecnológico de Oaxaca</td></tr>
  <tr><td><b>Carrera</b></td><td>Ingeniería en Sistemas Computacionales</td></tr>
  <tr><td><b>Materia</b></td><td>Gestión de Proyectos de Software (SCG-1009)</td></tr>
  <tr><td><b>Docente</b></td><td>Martinez Nieto Adelina</td></tr>
  <tr><td><b>Equipo</b></td><td>Equipo 7, grupo 8SC</td></tr>
  <tr><td><b>Integrantes</b></td><td>Mendez Garcia Angel De Jesus · Mendoza Jimenez Melody Nathalie</td></tr>
  <tr><td><b>Periodo</b></td><td>16 de agosto al 14 de diciembre de 2026 (desarrollo del 9 de octubre al 10 de diciembre)</td></tr>
  <tr><td><b>Presentación final</b></td><td>Expoproyectos, 14 de diciembre de 2026</td></tr>
</table>

<a name="contenido"></a>
<img src="docs/img/readme/seccion-contenido.svg" alt="Contenido" width="100%">

<table>
  <tr>
    <td valign="top" width="33%">
      <img src="https://img.shields.io/badge/Proyecto-006194?style=for-the-badge" alt="Proyecto"><br>
      1. <a href="#descripcion">Descripción</a><br>
      2. <a href="#novedades">Novedades del sprint 6</a><br>
      3. <a href="#funcionalidades">Funcionalidades</a><br>
      4. <a href="#tipos-de-actividad">Tipos de actividad</a><br>
      5. <a href="#cursos">Cursos</a><br>
      6. <a href="#capturas">Capturas de pantalla</a><br>
      7. <a href="#recorrido">Recorrido de un estudiante</a>
    </td>
    <td valign="top" width="33%">
      <img src="https://img.shields.io/badge/Parte_técnica-006c4a?style=for-the-badge" alt="Parte técnica"><br>
      8. <a href="#arquitectura">Arquitectura</a><br>
      9. <a href="#acceso-con-codigo">Acceso con código</a><br>
      10. <a href="#tecnologias">Tecnologías</a><br>
      11. <a href="#estructura">Estructura del repositorio</a><br>
      12. <a href="#instalacion-local">Instalación local</a><br>
      13. <a href="#despliegue">Despliegue</a><br>
      14. <a href="#api">API</a>
    </td>
    <td valign="top" width="33%">
      <img src="https://img.shields.io/badge/Calidad_y_cierre-8d4b00?style=for-the-badge" alt="Calidad y cierre"><br>
      15. <a href="#seguridad">Seguridad y privacidad</a><br>
      16. <a href="#accesibilidad">Accesibilidad</a><br>
      17. <a href="#pruebas">Pruebas</a><br>
      18. <a href="#metodologia">Metodología y flujo de trabajo</a><br>
      19. <a href="#limitaciones">Limitaciones conocidas</a><br>
      20. <a href="#documentacion">Documentación</a><br>
      21. <a href="#equipo">Equipo</a> · <a href="#licencia">Licencia</a>
    </td>
  </tr>
</table>

<a name="descripcion"></a>
<img src="docs/img/readme/seccion-01-descripcion.svg" alt="1. Descripción" width="100%">

Muchas personas adultas evitan la aplicación de su banco o los pagos en línea por miedo a equivocarse o a caer en un fraude. Viva Tech les ofrece un lugar seguro para practicar: cursos divididos en **módulos** de menos de 15 minutos, con explicaciones sencillas y **actividades** en un celular simulado de un banco ficticio. En ninguna práctica se usan datos bancarios reales ni dinero. Los requerimientos parten de una encuesta aplicada a 102 personas.

La plataforma también da a las maestras y los maestros las herramientas para acompañar a sus grupos: ven el avance de cada estudiante, crean sus propios cursos sin programar y pueden tomar los cursos como los vería un estudiante. Un administrador gestiona las cuentas, los grupos, las categorías, los permisos y las horas de capacitación de cada curso.

> [!NOTE]
> **Público objetivo.** Personas adultas de 30 a 50 años que trabajan en el centro del estado de Oaxaca y que usan principalmente el celular para conectarse. Por eso la plataforma está pensada primero para pantallas de teléfono.

**Objetivo general.** Desarrollar una plataforma web accesible que permita a personas adultas adquirir habilidades básicas de banca móvil y pagos digitales mediante módulos cortos y actividades guiadas, con seguimiento de su avance por parte de sus maestros.

<p align="center">
  <img src="docs/img/cifras.svg" alt="Viva Tech en cifras: 102 personas encuestadas, 6 cursos, 27 módulos, 160 actividades guiadas, 6 tipos de actividad y 2 961 pruebas automáticas." width="100%">
</p>

<a name="novedades"></a>
<img src="docs/img/readme/seccion-02-novedades.svg" alt="2. Novedades del sprint 6" width="100%">

Después de la evaluación del 1 de diciembre se agregó un sexto sprint, del 1 al 10 de diciembre, para atender las observaciones de la docente. Se integraron 15 *pull requests* y se agregaron los requerimientos RF-42 a RF-47.

<table>
  <tr>
    <td width="33%" valign="top">
      <img src="docs/img/readme/novedad-whatsapp.svg" alt="" width="48">
      <h4>Entrar con WhatsApp</h4>
      La persona elige recibir su código de 6 números <b>por WhatsApp</b> o <b>por mensaje de texto</b>. La pantalla muestra el número desde el que llega el WhatsApp. <sub>RF-42</sub>
    </td>
    <td width="33%" valign="top">
      <img src="docs/img/readme/novedad-modulos.svg" alt="" width="48">
      <h4>Módulos y actividades</h4>
      «Lección» ahora se llama <b>módulo</b> y «paso», <b>actividad</b>. Cada módulo admite hasta 12 actividades y el editor avisa al llegar al límite. <sub>RF-47</sub>
    </td>
    <td width="33%" valign="top">
      <img src="docs/img/readme/novedad-practicas.svg" alt="" width="48">
      <h4>Tres prácticas nuevas</h4>
      <b>Varias pantallas</b> (una tarea completa, como un pago), <b>Escribir</b> (copiar un dato de un recibo) y <b>Mensajes</b> (decidir si un mensaje es real o un engaño).
    </td>
  </tr>
  <tr>
    <td valign="top">
      <img src="docs/img/readme/novedad-escuchar.svg" alt="" width="48">
      <h4>Palabras nuevas y «Escuchar»</h4>
      Cada módulo presenta las palabras nuevas antes de la práctica. El botón <b>Escuchar</b> lee en voz alta la actividad con la voz del navegador. <sub>RF-46</sub>
    </td>
    <td valign="top">
      <img src="docs/img/readme/novedad-ayuda.svg" alt="" width="48">
      <h4>Ayuda progresiva</h4>
      <b>Mira cómo se hace</b> muestra una mano que hace la tarea. Después de dos respuestas incorrectas, la plataforma marca la opción correcta con «Aquí». <sub>RF-45</sub>
    </td>
    <td valign="top">
      <img src="docs/img/readme/novedad-horas.svg" alt="" width="48">
      <h4>Horas de capacitación</h4>
      El administrador asigna a cada curso de 1 a 40 horas, que se copian al certificado cuando se emite. <sub>RF-43</sub>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <img src="docs/img/readme/novedad-vista-estudiante.svg" alt="" width="48">
      <h4>Vista de estudiante</h4>
      El maestro cambia a <b>Ver como estudiante</b> para tomar un curso como lo haría un alumno; su avance y sus certificados se guardan en su cuenta. <sub>RF-44</sub>
    </td>
    <td valign="top">
      <img src="docs/img/readme/novedad-expoproyectos.svg" alt="" width="48">
      <h4>Cursos de Expoproyectos</h4>
      Dos cursos nuevos con 12 módulos y 78 actividades: <i>Mi banco en el celular, paso a paso</i> y <i>Paga tus recibos desde el celular</i>.
    </td>
    <td valign="top">
      <img src="docs/img/readme/novedad-verificacion.svg" alt="" width="48">
      <h4>Verificación más clara</h4>
      La página pública del certificado tiene un botón <b>Regresar</b> si se abrió desde la plataforma, o <b>Ir a Viva Tech</b> si se abrió con el QR.
    </td>
  </tr>
</table>

<a name="funcionalidades"></a>
<img src="docs/img/readme/seccion-03-funcionalidades.svg" alt="3. Funcionalidades" width="100%">

### Por rol

| Rol | Funciones |
|---|---|
| <img src="https://img.shields.io/badge/Estudiante-006194?style=flat-square" alt="Estudiante"> | Entrar con su número de celular y un código por WhatsApp o SMS, tomar cursos publicados, avanzar por módulos y actividades con guardado automático, retomar donde se quedó, repasar cursos terminados, obtener certificados con folio, horas de capacitación y código QR, imprimirlos y compartirlos en LinkedIn. |
| <img src="https://img.shields.io/badge/Maestra_o_maestro-006c4a?style=flat-square" alt="Maestra o maestro"> | Crear y administrar sus grupos, agregar y retirar estudiantes, consultar el avance y la última actividad de cada uno, crear cursos con el editor de contenido y **tomar cursos desde su vista de estudiante**. |
| <img src="https://img.shields.io/badge/Administrador-8d4b00?style=flat-square" alt="Administrador"> | Todo lo anterior sobre cualquier grupo y curso (excepto tomar cursos), además de cambiar roles, desactivar cuentas, cambiar el número de celular de una cuenta, asignar maestros a grupos, administrar categorías, mover cursos, dar permisos de edición y **fijar las horas de capacitación**. Consulta el resumen y el progreso general. |
| <img src="https://img.shields.io/badge/Público_sin_cuenta-40474f?style=flat-square" alt="Público sin cuenta"> | Verificar la autenticidad de un certificado con su código o escaneando el QR. |

### Principales características

- **Acceso sin contraseñas.** Número de celular y código de un solo uso por **WhatsApp** (API de WhatsApp Cloud de Meta) o por **SMS** con reCAPTCHA (Firebase Authentication). Las dos vías terminan en la misma sesión de Firebase.
- **Seis tipos de actividad.** Lectura, tres prácticas en un celular simulado y dos de opción y mensajes (ver [Tipos de actividad](#tipos-de-actividad)). Cada práctica da una pista cuando la persona se equivoca.
- **Apoyos para aprender.** Palabras nuevas con su significado, botón *Escuchar*, demostración con *Mira cómo se hace* y ayuda progresiva después de dos errores.
- **Editor de contenido.** Cursos, módulos y actividades con vista previa, reordenamiento, validación de reglas de publicación (de 3 a 12 actividades y al menos una práctica por módulo), fecha de cierre, regreso a borrador y retiro de cursos conservando el historial de los estudiantes.
- **Certificados verificables.** Folio único, duración, horas de capacitación, módulos completados y código QR que abre una página pública de verificación.
- **Seguimiento.** Avance por grupo y progreso general, sin duplicar finalizaciones de estudiantes que pertenecen a varios grupos.
- **Perfil.** Foto de perfil con acceso restringido, corrección de nombre y apodo, y cambio del propio número con confirmación por SMS.
- **Accesibilidad.** Tres tamaños de letra, diseño adaptable desde 320 px, navegación con teclado y textos en lenguaje claro.
- **Aplicación instalable.** Manifiesto web, íconos y aviso sin conexión.

<a name="tipos-de-actividad"></a>
<img src="docs/img/readme/seccion-04-tipos-de-actividad.svg" alt="4. Tipos de actividad" width="100%">

Cada módulo combina actividades de lectura con al menos una práctica. Las prácticas ocurren en un celular simulado del *Banco Ejemplo*, marcado siempre como práctica.

| Actividad | Qué hace la persona | Desde |
|---|---|:---:|
| **Lectura** | Lee la explicación, con íconos, listas, avisos, hasta 3 palabras nuevas y, si hace falta, un video de YouTube. | <img src="https://img.shields.io/badge/Sprint_4-004870?style=flat-square" alt="Sprint 4"> |
| **Toca el botón correcto** | Toca el botón indicado en una pantalla del banco simulado (hasta 6 botones). | <img src="https://img.shields.io/badge/Sprint_4-004870?style=flat-square" alt="Sprint 4"> |
| **Elige la respuesta correcta** | Responde una pregunta con hasta 4 opciones. | <img src="https://img.shields.io/badge/Sprint_4-004870?style=flat-square" alt="Sprint 4"> |
| **Varias pantallas** | Hace una tarea completa tocando botones en varias pantallas seguidas, como un pago real. | <img src="https://img.shields.io/badge/Sprint_6_·_nueva-8d4b00?style=flat-square" alt="Sprint 6 · nueva"> |
| **Escribir** | Copia un dato de un recibo de práctica (número de servicio o importe) con un teclado numérico grande. | <img src="https://img.shields.io/badge/Sprint_6_·_nueva-8d4b00?style=flat-square" alt="Sprint 6 · nueva"> |
| **Mensajes: ¿real o engaño?** | Abre un mensaje en una aplicación de mensajes simulada y decide si es confiable o un intento de fraude. | <img src="https://img.shields.io/badge/Sprint_6_·_nueva-8d4b00?style=flat-square" alt="Sprint 6 · nueva"> |

> [!TIP]
> En las prácticas marcadas como **guiadas**, la demostración arranca sola: una mano muestra qué tocar y un texto explica cada movimiento. La persona puede verla otra vez o detenerla cuando quiera.

<a name="cursos"></a>
<img src="docs/img/readme/seccion-05-cursos.svg" alt="5. Cursos" width="100%">

El contenido se carga desde archivos JSON validados con las mismas reglas que usa el editor. Hay dos cargas: la inicial y la preparada para Expoproyectos.

| Curso | Categoría | Módulos | Actividades | Carga |
|---|---|:---:|:---:|---|
| Uso seguro de la aplicación del banco | Banca móvil | 3 | 17 | <img src="https://img.shields.io/badge/Inicial-006194?style=flat-square" alt="Inicial"> |
| Pago de servicios en línea | Pagos digitales | 3 | 13 | <img src="https://img.shields.io/badge/Inicial-006194?style=flat-square" alt="Inicial"> |
| Tu banco en el celular, sin miedo | Banca móvil | 4 | 25 | <img src="https://img.shields.io/badge/Inicial-006194?style=flat-square" alt="Inicial"> |
| Paga la luz y el agua desde tu celular | Pagos digitales | 5 | 27 | <img src="https://img.shields.io/badge/Inicial-006194?style=flat-square" alt="Inicial"> |
| **Mi banco en el celular, paso a paso** | Banca móvil | 6 | 39 | <img src="https://img.shields.io/badge/Expoproyectos-8d4b00?style=flat-square" alt="Expoproyectos"> |
| **Paga tus recibos desde el celular** | Pagos digitales | 6 | 39 | <img src="https://img.shields.io/badge/Expoproyectos-8d4b00?style=flat-square" alt="Expoproyectos"> |
| **Total** | | **27** | **160** | |

<a name="capturas"></a>
<img src="docs/img/readme/seccion-06-capturas.svg" alt="6. Capturas de pantalla" width="100%">

Capturas tomadas de la versión en producción. Los nombres que aparecen son de cuentas de prueba del equipo.

> [!NOTE]
> Estas capturas son de la versión entregada el 30 de noviembre. Desde el sprint 6 la plataforma dice «módulo» en lugar de «lección» y «actividad» en lugar de «paso», y la pantalla de acceso ofrece el código por WhatsApp o por mensaje de texto.

<table>
  <tr>
    <td width="50%" valign="top">
      <h4 align="center">Figura 1 · Acceso sin contraseñas</h4>
      <img src="docs/capturas/acceso.jpg" alt="Pantalla «Entra a Viva Tech» con el paso 1 de 2: campo para el número de celular con prefijo +52, casilla del Aviso de Privacidad y botón Enviar código por SMS.">
      <p><sub>La persona escribe su número de 10 dígitos, acepta el Aviso de Privacidad y recibe un código de 6 números. Los dos pasos se muestran arriba para que sepa siempre en qué punto va, y un recuadro al final le recuerda que puede pedir apoyo a su maestra o maestro.</sub></p>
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
      <img src="docs/capturas/leccion-practica.jpg" alt="Actividad 3 de 6 de un módulo: un celular simulado muestra tres resultados en la tienda de aplicaciones y la indicación de tocar el que sí es del banco.">
      <p><sub>Actividad de tipo <i>Toca el botón correcto</i>: la historia de Doña Rosa pide elegir la aplicación oficial del Banco Ejemplo entre tres resultados parecidos, dos de ellos falsos. La franja verde recuerda que es una práctica y no la aplicación real del banco. La barra superior muestra el avance.</sub></p>
    </td>
    <td valign="top">
      <h4 align="center">Figura 4 · Certificado verificable</h4>
      <img src="docs/capturas/certificado.jpg" alt="Certificado de finalización del curso Tu banco en el celular, sin miedo, con folio VT-2026-000004, módulos completados, fechas, sello y código QR.">
      <p><sub>Al terminar todos los módulos de un curso se genera un certificado con folio único, duración aproximada, módulos completados y fechas; desde el sprint 6 también muestra las horas de capacitación. El código QR abre la página pública de verificación, que confirma su autenticidad sin mostrar el número de celular.</sub></p>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h4 align="center">Figura 5 · Editor de contenido con vista previa</h4>
      <img src="docs/capturas/editor-vista-previa.jpg" alt="Vista previa de una actividad en el editor: celular simulado con la opción Pagar servicios marcada como correcta y el mensaje ¡Muy bien! Ahí se pagan la luz, el agua y el teléfono.">
      <p><sub>Las maestras y los maestros crean módulos sin programar. Antes de publicar, la vista previa muestra la actividad tal como la verá el alumno, incluida la respuesta a un acierto. El botón <i>Reiniciar vista previa</i> permite probarla otra vez.</sub></p>
    </td>
    <td valign="top">
      <h4 align="center">Figura 6 · Panel del administrador</h4>
      <img src="docs/capturas/inicio-administrador.jpg" alt="Panel de administración con tarjetas de resumen de estudiantes, maestros, grupos y lecciones, y accesos a Cuentas y roles, Grupos, Progreso general y Contenido.">
      <p><sub>El resumen muestra cuántos estudiantes y maestros hay (activos y desactivados), los grupos y los módulos publicados y completados. Debajo están los accesos a las cuatro áreas de gestión: cuentas y roles, grupos, progreso general y contenido.</sub></p>
    </td>
  </tr>
</table>

<a name="recorrido"></a>
<img src="docs/img/readme/seccion-07-recorrido.svg" alt="7. Recorrido de un estudiante" width="100%">

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#cce5ff", "primaryTextColor": "#001d31", "primaryBorderColor": "#006194", "lineColor": "#006194", "fontFamily": "Segoe UI, Arial, sans-serif"}}}%%
flowchart LR
    A["Escribe su<br/>número de celular"] --> W{"¿Cómo recibe<br/>el código?"}
    W -- "WhatsApp" --> K["Escribe los<br/>6 números"]
    W -- "SMS" --> K
    K --> B["Elige un curso<br/>disponible"]
    B --> C["Avanza por módulos<br/>de menos de 15 min"]
    C --> D{"¿Terminó todos<br/>los módulos?"}
    D -- "No, sigue después" --> C
    D -- "Sí" --> E["Obtiene su certificado<br/>con folio, horas y QR"]
    E --> F["Lo imprime o lo<br/>comparte en LinkedIn"]
```

El avance se guarda en cada actividad, así que la persona puede cerrar la página y retomar después en el mismo punto. Su maestra o maestro ve ese avance desde el panel del grupo.

<a name="arquitectura"></a>
<img src="docs/img/readme/seccion-08-arquitectura.svg" alt="8. Arquitectura" width="100%">

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#cce5ff", "primaryTextColor": "#001d31", "primaryBorderColor": "#006194", "lineColor": "#006194", "secondaryColor": "#eaedff", "tertiaryColor": "#f2f3ff", "fontFamily": "Segoe UI, Arial, sans-serif"}}}%%
flowchart LR
    U["Navegador<br/>celular o computadora"]
    FA["Firebase<br/>Authentication"]
    WA["WhatsApp Cloud API<br/>Meta"]
    subgraph VPS["Servidor VPS · Ubuntu 24.04"]
        N["Nginx<br/>proxy inverso y TLS"]
        S["Frontend React<br/>archivos estáticos"]
        B["API REST · Node.js + Express<br/>servicio systemd en 127.0.0.1:3000"]
        P[("PostgreSQL 18<br/>solo local")]
        D["Fotos de perfil<br/>disco del servidor"]
    end
    U -- HTTPS --> N
    U -- "SMS, reCAPTCHA<br/>y sesión" --> FA
    N -- "/" --> S
    N -- "/api" --> B
    B --> P
    B --> D
    B -- "verifica tokens y<br/>crea custom tokens" --> FA
    B -- "envía el código<br/>con plantilla" --> WA
```

- El frontend obtiene un token de Firebase al iniciar sesión y lo envía en cada solicitud a la API.
- El backend verifica el token con Firebase Admin SDK. El rol, el estado de la cuenta y los permisos se deciden en el servidor con los datos de PostgreSQL, nunca con lo que envía el navegador.
- El número de celular lo administra Firebase Authentication; no se guarda en la base de datos de la aplicación.
- La página y la API comparten dominio: Nginx entrega el frontend y redirige `/api` al backend, que solo escucha dentro del servidor.

<a name="acceso-con-codigo"></a>
<img src="docs/img/readme/seccion-09-acceso-con-codigo.svg" alt="9. Acceso con código" width="100%">

Desde el sprint 6 hay dos formas de recibir el código. Con **SMS**, Firebase envía y verifica el código. Con **WhatsApp**, el backend genera el código, lo envía con una plantilla aprobada por Meta y, si es correcto, crea un *custom token* de Firebase; así la sesión, los roles y los permisos funcionan igual en las dos vías.

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#cce5ff", "primaryTextColor": "#001d31", "primaryBorderColor": "#006194", "lineColor": "#006194", "actorBkg": "#cce5ff", "actorBorder": "#006194", "noteBkgColor": "#eaedff", "noteBorderColor": "#93ccff", "fontFamily": "Segoe UI, Arial, sans-serif"}}}%%
sequenceDiagram
    actor P as Persona
    participant F as Frontend
    participant A as API
    participant BD as PostgreSQL
    participant M as WhatsApp (Meta)
    participant FB as Firebase
    P->>F: Elige «Por WhatsApp» y escribe su número
    F->>A: POST /api/acceso/whatsapp/codigo
    A->>BD: Guarda el HMAC del teléfono y del código
    A->>M: Plantilla codigo_viva_tech con el código
    M-->>P: WhatsApp con 6 números y botón «Copiar código»
    P->>F: Escribe el código
    F->>A: POST /api/acceso/whatsapp/verificar
    A->>BD: Compara el HMAC y cuenta el intento
    A->>FB: Crea un custom token para ese número
    A-->>F: Token
    F->>FB: Inicia sesión con el token
    Note over F,FB: Desde aquí, la sesión es igual que con SMS
```

<p align="center">
  <img src="docs/img/readme/acceso-reglas.svg" alt="Reglas del código por WhatsApp. Vigencia del código: 10 minutos. Intentos por código: 5. Espera para pedir otro: 60 segundos. Códigos por hora: 5 por número." width="100%">
</p>

<a name="tecnologias"></a>
<img src="docs/img/readme/seccion-10-tecnologias.svg" alt="10. Tecnologías" width="100%">

| Capa | Tecnología |
|---|---|
| Frontend | React 19, Vite 8, React Router 8, CSS propio basado en un sistema de diseño (`vt-*`), `qrcode.react`, Web Speech API para *Escuchar* |
| Backend | Node.js 24, Express 5, `multer` para la carga de fotos |
| Base de datos | PostgreSQL 18, migraciones con `node-pg-migrate` |
| Autenticación | Firebase Authentication por teléfono (cliente), Firebase Admin SDK (servidor) y WhatsApp Cloud API de Meta |
| Servidor | VPS en DigitalOcean con Ubuntu 24.04, Nginx, systemd y certificado de Let's Encrypt |
| Herramientas | ESLint, pruebas con `node:test`, colección de API en Bruno, GitHub y GitHub Projects |

<details>
<summary><b>Sistema de diseño</b></summary>
<br>

La interfaz usa una paleta propia, definida en `frontend/src/styles/viva-tech-design-system.css`, con contrastes revisados para texto sobre fondo claro.

| Muestra | Variable | Uso |
|:---:|---|---|
| ![#004870](https://img.shields.io/badge/-%23004870-004870?style=flat-square) | `--vt-primary` | Azul oscuro: énfasis y estado *hover* |
| ![#006194](https://img.shields.io/badge/-%23006194-006194?style=flat-square) | `--vt-primary-container` | Azul de acción principal (botones) |
| ![#cce5ff](https://img.shields.io/badge/-%23cce5ff-cce5ff?style=flat-square) | `--vt-primary-fixed` | Fondos suaves y actividad actual |
| ![#006c4a](https://img.shields.io/badge/-%23006c4a-006c4a?style=flat-square) | `--vt-secondary` | Verde de acierto y avisos de práctica |
| ![#8d4b00](https://img.shields.io/badge/-%238d4b00-8d4b00?style=flat-square) | `--vt-tertiary-container` | Ámbar de certificados y logros |
| ![#131b2e](https://img.shields.io/badge/-%23131b2e-131b2e?style=flat-square) | `--vt-on-surface` | Texto principal (16.9:1 sobre blanco) |

</details>

<a name="estructura"></a>
<img src="docs/img/readme/seccion-11-estructura.svg" alt="11. Estructura del repositorio" width="100%">

```text
VivaTech/
├── frontend/                 Aplicación React
│   ├── public/               Manifiesto, íconos e imágenes públicas
│   └── src/
│       ├── components/       Componentes reutilizables (acceso, actividades, simulador, contenido, grupos…)
│       ├── config/           Configuración de Firebase
│       ├── context/          Sesión y tamaño de texto
│       ├── hooks/            Respuestas, ayuda progresiva y demostración
│       ├── pages/            Pantallas por rol (estudiante, maestro, admin, grupos, contenido)
│       ├── services/         Llamadas a la API (incluido el acceso por WhatsApp)
│       ├── styles/           Sistema de diseño
│       └── utils/
├── backend/                  API REST
│   ├── data/                 Contenido inicial y de Expoproyectos (JSON)
│   ├── migrations/           11 migraciones de PostgreSQL
│   ├── scripts/              Primer administrador, cargas de contenido y validación
│   ├── src/
│   │   ├── config/           Base de datos y Firebase Admin
│   │   ├── middlewares/      Autenticación y autorización por rol
│   │   ├── routes/
│   │   └── services/         Reglas de negocio, códigos y envío por WhatsApp
│   └── test/                 61 archivos de pruebas automatizadas
├── docs/
│   ├── bruno/VivaTech API/   Colección de solicitudes de la API
│   ├── capturas/             Capturas de este README
│   ├── contenido/            Ejemplos de cursos en JSON
│   └── img/                  Banner y gráficos de este README
└── README.md
```

> [!NOTE]
> En la interfaz se dice «módulo» y «actividad», pero en la base de datos, la API y el código se conservan los nombres `lecciones` y `pasos`.

<a name="instalacion-local"></a>
<img src="docs/img/readme/seccion-12-instalacion-local.svg" alt="12. Instalación local" width="100%">

### Requisitos

- Node.js 24 y npm.
- PostgreSQL con una base de datos vacía para desarrollo.
- Un proyecto de Firebase con Authentication por teléfono habilitado, una aplicación web registrada y números de prueba configurados.
- Una llave de cuenta de servicio de Firebase, guardada fuera del repositorio. Se usa para el cambio de teléfono por administrador y para firmar los *custom tokens* del acceso por WhatsApp.
- *(Opcional, para WhatsApp)* Una aplicación en Meta for Developers con WhatsApp Cloud API, un token de usuario del sistema y una plantilla de autenticación aprobada (por defecto, `codigo_viva_tech`, con el código en el cuerpo y un botón «Copiar código»).

### 1. Clonar e instalar dependencias

El frontend y el backend tienen su propio `package.json`.

```bash
git clone https://github.com/Angel-2329/VivaTech.git
cd VivaTech

cd backend && npm ci
cd ../frontend && npm ci
```

### 2. Variables de entorno

<details open>
<summary><b>Backend</b>: crear <code>backend/.env</code> a partir de <code>backend/.env.example</code></summary>
<br>

| Variable | Descripción |
|---|---|
| `PORT` | Puerto de la API. Por defecto, `3000`. |
| `NODE_ENV` | `development` o `production`. En producción se desactivan las rutas de diagnóstico. |
| `DATABASE_URL` | Cadena de conexión de PostgreSQL. |
| `FIREBASE_PROJECT_ID` | ID del proyecto de Firebase; debe coincidir con el del frontend. |
| `FRONTEND_ORIGIN` | Origen permitido por CORS, sin `/` final. Ejemplo: `http://localhost:5173`. |
| `FOTOS_DIR` | Ruta absoluta, fuera del repositorio, donde se guardan las fotos de perfil. |
| `GOOGLE_APPLICATION_CREDENTIALS` | Ruta absoluta a la llave de la cuenta de servicio de Firebase. |
| `WHATSAPP_ID_NUMERO` | Identificador del número de teléfono en WhatsApp Cloud API. |
| `WHATSAPP_TOKEN` | Token permanente del usuario del sistema de Meta. |
| `WHATSAPP_PLANTILLA` | Nombre de la plantilla aprobada. Por defecto, `codigo_viva_tech`. |
| `WHATSAPP_IDIOMA` | Idioma de la plantilla. Por defecto, `es_MX`. |
| `WHATSAPP_PREFIJO_MX` | Prefijo de país. Por defecto, `52`; algunas cuentas necesitan `521`. |
| `CODIGOS_WHATSAPP_SECRETO` | Texto al azar de 32 caracteres o más para calcular el HMAC de teléfonos y códigos. |

Sin `WHATSAPP_TOKEN` y `WHATSAPP_ID_NUMERO`, la API responde `503` en el acceso por WhatsApp y el SMS sigue funcionando.

</details>

<details open>
<summary><b>Frontend</b>: crear <code>frontend/.env.local</code> a partir de <code>frontend/.env.example</code></summary>
<br>

| Variable | Descripción |
|---|---|
| `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID` | Configuración de la aplicación web de Firebase. |
| `VITE_FIREBASE_AUTH_TESTING` | `true` para usar números de prueba en desarrollo sin reCAPTCHA real. Solo tiene efecto con `npm run dev`. |
| `VITE_API_URL` | URL de la API, incluido `/api`. Ejemplo: `http://localhost:3000/api`. |
| `VITE_URL_PUBLICA` | Origen público HTTPS para el QR y el enlace de LinkedIn. Vacío usa el dominio con el que se abrió la página. |
| `VITE_CAMBIO_TELEFONO` | `false` oculta la opción «Cambiar mi número» de *Mi perfil*. |
| `VITE_ACCESO_WHATSAPP` | `true` para que la pantalla de entrada ofrezca el código por WhatsApp. |
| `VITE_WHATSAPP_NUMERO_VISIBLE` | Número desde el que llega el WhatsApp; se muestra en la pantalla de entrada. |

</details>

> [!WARNING]
> Las variables `VITE_*` quedan visibles en el navegador. No coloques ahí llaves privadas. Ningún archivo `.env`, llave de servicio, token de Meta, token de Firebase o UID real debe subirse al repositorio.

### 3. Base de datos

Desde `backend`:

```bash
npm run migrate:up
```

Se aplican 11 migraciones en orden; las dos últimas agregan la tabla `codigos_whatsapp` y la columna `horas_capacitacion`. `npm run migrate:down` revierte la última y, si es la inicial, borra las tablas: no se usa para arrancar el proyecto ni sobre una base con datos.

### 4. Primer administrador y contenido

1. Inicia el backend y el frontend (paso 5), entra con un número de prueba y registra el nombre.
2. Copia el *User UID* de esa cuenta en Firebase Console (*Authentication* → *Users*).
3. Desde `backend`:

```bash
npm run crear-admin -- "UID_DEL_USUARIO"
npm run cargar-categorias -- "UID_DEL_USUARIO"
npm run cargar-contenido -- "UID_DEL_USUARIO"          # 4 cursos iniciales
npm run cargar-contenido -- "UID_DEL_USUARIO" expo     # 2 cursos de Expoproyectos
```

Las cargas se ejecutan en una transacción y no duplican datos si se repiten. Los cursos anteriores que ya no se quieran mostrar se retiran desde *Contenido*, sin perder el historial de los estudiantes.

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

<a name="despliegue"></a>
<img src="docs/img/readme/seccion-13-despliegue.svg" alt="13. Despliegue" width="100%">

La versión en producción está en **https://vivatech.proyectos-ito.lat**, en un servidor privado virtual (VPS) de DigitalOcean con Ubuntu 24.04.

| Componente | Configuración |
|---|---|
| Código | Clon del repositorio en `/srv/vivatech/app`, en la rama `main`, propiedad del usuario de sistema `vivatech`. |
| Backend | Servicio de systemd `vivatech-api`, con su propio usuario de sistema sin acceso por consola. Escucha solo en `127.0.0.1:3000` y se reinicia solo si falla o si se reinicia el servidor. |
| Variables | `/etc/vivatech/api.env` para la API (incluidas las de WhatsApp) y `/etc/vivatech/migraciones.env` para migraciones y scripts, ambas con permisos `0600` y fuera del repositorio. |
| Frontend | Compilación de producción publicada en `/var/www/vivatech`. |
| Nginx | Sirve el frontend, redirige `/api/` a `127.0.0.1:3000`, devuelve `index.html` en las rutas de React Router y limita por IP las solicitudes a la verificación pública de certificados. |
| HTTPS | Certificado de Let's Encrypt con renovación automática (Certbot) y redirección de HTTP a HTTPS. |
| PostgreSQL | Versión 18, solo accesible desde el propio servidor. Dos roles: uno dueño del esquema para migraciones y otro con permisos mínimos para la API. |
| Fotos de perfil | Carpeta `/var/lib/vivatech/fotos`, accesible solo para el servicio de la API. |
| Respaldos | Respaldo diario de la base de datos y de las fotos, con suma de verificación SHA-256. |
| Firewall | UFW con solo SSH, HTTP y HTTPS abiertos; acceso SSH reforzado. |
| Firebase | Dominio de producción agregado en *Authorized domains*. |
| WhatsApp | Plantilla de autenticación aprobada por Meta y método de pago registrado, para que el código llegue a cualquier número. |

<details>
<summary><b>Publicar una versión nueva</b></summary>
<br>

En el servidor y después de un respaldo:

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

En producción el frontend se compila con `frontend/.env.production.local`, que usa `VITE_API_URL=/api`, `VITE_ACCESO_WHATSAPP=true` para ofrecer el código por WhatsApp y no activa el modo de prueba de Firebase, por lo que el reCAPTCHA es real.

</details>

> [!TIP]
> Antes de cada despliegue se guarda una copia del frontend publicado y un respaldo de la base. Si algo falla, se vuelve al commit anterior, se publica la copia del frontend y se reinicia el servicio; la base solo se restaura si los datos se dañaron.

<a name="api"></a>
<img src="docs/img/readme/seccion-14-api.svg" alt="14. API" width="100%">

API REST montada en `/api`. Salvo las rutas públicas, todas requieren el encabezado:

```text
Authorization: Bearer <token de Firebase>
```

| Área | Rutas principales | Acceso |
|---|---|---|
| Diagnóstico | `GET /health` | Público |
| Acceso por WhatsApp | `POST /acceso/whatsapp/codigo`, `POST /acceso/whatsapp/verificar` | Público (con límites por número) |
| Perfil y foto | `/perfil`, `/perfil/foto`, `/usuarios/:uid/foto` | Persona autenticada (foto ajena: administrador o su maestro) |
| Cursos del estudiante | `/cursos-disponibles`, `/mis-cursos/en-curso`, `/mis-cursos/terminados`, `/mis-grupos` | Estudiante, o maestro en su vista de estudiante |
| Módulos y progreso | `GET /lecciones/:id`, `PUT /lecciones/:id/progreso` | Estudiante, o maestro en su vista de estudiante |
| Certificados | `POST /cursos/:id/certificado`, `GET /mis-certificados` | Estudiante, o maestro en su vista de estudiante |
| Verificación | `GET /certificados/verificar/:codigo` | Público (con límite de solicitudes por IP) |
| Grupos | `/grupos`, `/grupos/:id/estudiantes`, `/grupos/:id/maestros` | Maestro asignado o administrador; maestros del grupo, solo administrador |
| Contenido | `/contenido`, `/categorias`, `/cursos`, `/lecciones`, `/pasos` | Maestro autor, maestro con permiso o administrador; categorías y horas de capacitación, solo administrador |
| Administración | `/admin/usuarios`, `/admin/resumen`, `/admin/progreso`, `/admin/cursos/:id/editores` | Administrador |

Los errores tienen un formato común:

```json
{ "ok": false, "mensaje": "Descripción del problema", "codigo": "codigo_opcional" }
```

<details>
<summary><b>Códigos de respuesta</b></summary>
<br>

| HTTP | Significado |
|---|---|
| `400` | Datos inválidos, o el número no puede recibir WhatsApp |
| `401` | Sin autenticación o token rechazado |
| `403` | Rol no autorizado, cuenta desactivada o acción no permitida |
| `404` | Recurso inexistente o ajeno |
| `409` | Conflicto: duplicado, curso incompleto o estado que no permite la operación |
| `429` | Demasiadas solicitudes: verificación de certificados desde la misma IP, o demasiados códigos o intentos de WhatsApp |
| `503` | Base de datos, disco, Firebase o WhatsApp no disponibles |

Las respuestas del acceso por WhatsApp pueden incluir `intentosRestantes` o `segundosRestantes` para que la pantalla le diga a la persona cuánto esperar.

</details>

Las solicitudes de ejemplo de cada ruta están en la [colección de Bruno](docs/bruno/VivaTech%20API/).

<a name="seguridad"></a>
<img src="docs/img/readme/seccion-15-seguridad.svg" alt="15. Seguridad y privacidad" width="100%">

- **Sin contraseñas.** La identidad se confirma con un código de un solo uso por SMS (Firebase con reCAPTCHA) o por WhatsApp; el backend valida el token en cada solicitud.
- **Códigos de WhatsApp protegidos.** Solo se guarda el HMAC-SHA256 del teléfono y del código, calculado con un secreto del servidor; la comparación es en tiempo constante. Los registros del servidor nunca incluyen el número ni el código.
- **Autorización en el servidor.** Rol, estado y permisos se consultan en PostgreSQL. Una cuenta desactivada recibe `403` aunque tenga un token válido.
- **Datos mínimos.** El número de celular no se guarda en la base de la aplicación. Los cambios de número solo registran los últimos 4 dígitos.
- **Fotos protegidas.** Se validan por su contenido real (JPEG o WebP, hasta 300 KB), se guardan con nombre aleatorio fuera de la carpeta pública y solo las ven la persona, sus maestros y los administradores.
- **Verificación pública acotada.** La página del certificado muestra nombre, curso, módulos, horas, folio y fechas; nunca el número de celular. Nginx limita las consultas por IP para evitar que se prueben folios de forma masiva.
- **Mínimo privilegio en el servidor.** La API corre con un usuario de sistema propio y se conecta a PostgreSQL con un rol que no puede modificar el esquema.
- **Respuestas privadas** con `Cache-Control: no-store`.
- **Aviso de Privacidad** en `/aviso-de-privacidad`, con los derechos ARCO.

<a name="accesibilidad"></a>
<img src="docs/img/readme/seccion-16-accesibilidad.svg" alt="16. Accesibilidad" width="100%">

La plataforma se diseñó para personas adultas con poca experiencia digital:

- Botones grandes, textos en lenguaje claro e instrucciones paso a paso.
- Controles para aumentar o reducir el tamaño del texto en tres niveles.
- Botón **Escuchar** que lee la actividad en voz alta con una voz en español del propio navegador (de México, si está disponible); si el navegador no puede hablar, el botón no aparece.
- Palabras nuevas explicadas antes de usarlas, demostraciones con una mano animada y ayuda progresiva para que nadie se quede atorado.
- Diseño adaptable probado desde 320 px de ancho y con zoom del navegador al 200 %.
- Navegación con teclado, foco visible y diálogos que retienen el foco.
- Etiquetas y anuncios para lectores de pantalla, revisados con Narrador de Windows en el flujo de acceso y con NVDA en títulos de página, vistas previas del editor y manejo del foco.
- Colores con contraste revisado para texto normal (ver *Sistema de diseño* en [Tecnologías](#tecnologias)).

> [!IMPORTANT]
> Estas comprobaciones son parciales; el proyecto no declara conformidad completa con WCAG 2.2 AA.

<a name="pruebas"></a>
<img src="docs/img/readme/seccion-17-pruebas.svg" alt="17. Pruebas" width="100%">

| Tipo | Cómo se ejecuta | Alcance |
|---|---|---|
| Automatizadas (backend) | `cd backend && npm test` | 61 archivos con `node:test`: rutas, servicios, migraciones y scripts, con Firebase, PostgreSQL y WhatsApp simulados. En la versión final (`main`, 13 de diciembre de 2026) aprobaron **2 961 de 2 961** casos. |
| Estáticas (frontend) | `cd frontend && npm run lint && npm run build` | ESLint y compilación de producción. |
| API manual | Colección de Bruno en `docs/bruno/VivaTech API/` | Escenarios numerados por área: acceso, grupos, progreso, editor, certificados, permisos, teléfono y fotos. |
| Acceso | Celulares reales | Código por WhatsApp y por SMS, incluidos los mensajes de error, la espera para reenviar y el bloqueo por intentos. |
| Dispositivos reales | Navegador del celular y de la computadora | Cada cambio del sprint 6 se probó en una laptop, un iPhone 16 Plus y un Realme 14 Pro; también la instalación como aplicación, el aviso sin conexión y la lectura del QR desde otro teléfono. |
| Funcionales | Recorrido en el servidor de producción | Recorrido completo con los tres roles el 29 y 30 de noviembre de 2026, antes de la entrega del prototipo. |
| Usabilidad | Sesión con personas adultas | 13 de diciembre de 2026, con dos personas que tomaron cada una un curso de Expoproyectos y lo terminaron en 30 a 45 minutos. Lo que más ayuda necesitó fue reconocer un mensaje de estafa. |

<a name="metodologia"></a>
<img src="docs/img/readme/seccion-18-metodologia.svg" alt="18. Metodología y flujo de trabajo" width="100%">

El proyecto se desarrolló con **Scrum** y un modelo de prototipos, en **seis sprints** y una etapa de cierre. Los cinco primeros se planearon al inicio; el sexto se agregó después de la evaluación del 1 de diciembre.

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#cce5ff", "primaryTextColor": "#001d31", "primaryBorderColor": "#006194", "lineColor": "#006194", "doneTaskBkgColor": "#cce5ff", "doneTaskBorderColor": "#006194", "activeTaskBkgColor": "#006194", "activeTaskBorderColor": "#004870", "critBkgColor": "#8d4b00", "critBorderColor": "#8d4b00", "fontFamily": "Segoe UI, Arial, sans-serif"}}}%%
gantt
    dateFormat YYYY-MM-DD
    axisFormat %d %b
    section Sprints
    Sprint 1 · Requerimientos y diseño base      :done, 2026-10-09, 2026-10-20
    Sprint 2 · Acceso                            :done, 2026-10-20, 2026-10-24
    Sprint 3 · Paneles por rol                   :done, 2026-10-23, 2026-10-29
    Sprint 4 · Lecciones, editor y certificados  :done, 2026-10-29, 2026-11-17
    Sprint 5 · VPS, pruebas y entrega            :done, 2026-11-17, 2026-12-01
    Sprint 6 · Observaciones de la evaluación    :active, 2026-12-01, 2026-12-11
    Cierre · Documentación y usabilidad          :crit, 2026-12-11, 2026-12-15
    section Hitos
    Entrega del prototipo   :milestone, 2026-11-30, 0d
    Evaluación              :milestone, 2026-12-01, 0d
    Expoproyectos           :milestone, 2026-12-14, 0d
```

| Sprint | Objetivo | Fechas reales |
|:---:|---|---|
| <img src="https://img.shields.io/badge/Sprint_1-006194?style=flat-square" alt="Sprint 1"> | Requerimientos, modelo de datos, GitHub y diseño base | 9 al 19 de octubre |
| <img src="https://img.shields.io/badge/Sprint_2-006194?style=flat-square" alt="Sprint 2"> | Módulo de acceso: número de celular, código SMS, registro y aviso de privacidad | 20 al 23 de octubre |
| <img src="https://img.shields.io/badge/Sprint_3-006194?style=flat-square" alt="Sprint 3"> | Paneles del estudiante, el maestro y el administrador | 23 al 28 de octubre |
| <img src="https://img.shields.io/badge/Sprint_4-006194?style=flat-square" alt="Sprint 4"> | Lecciones, editor de contenido y certificados | 29 de octubre al 16 de noviembre |
| <img src="https://img.shields.io/badge/Sprint_5-006194?style=flat-square" alt="Sprint 5"> | VPS, pruebas, correcciones de la revisión del 17 de noviembre (permisos de edición, cambio de teléfono y foto de perfil), contenido ampliado y manual de usuario | 17 al 30 de noviembre |
| <img src="https://img.shields.io/badge/Sprint_6-8d4b00?style=flat-square" alt="Sprint 6"> | Observaciones de la evaluación del 1 de diciembre: acceso por WhatsApp, módulos y actividades, prácticas nuevas, horas de capacitación, vista de estudiante y cursos de Expoproyectos | 1 al 10 de diciembre |
| <img src="https://img.shields.io/badge/Cierre-006c4a?style=flat-square" alt="Cierre"> | Casos de uso, diagramas UML, plan de pruebas, pruebas de usabilidad, bitácoras y Expoproyectos | 11 al 14 de diciembre |

Las tareas se registraron en GitHub Projects y cada *pull request* fue revisado por el otro integrante antes de aceptarse.

**Ramas.** Cada cambio se hace en una rama propia con el prefijo `funcionalidad/`, entra por *pull request* a `frontend` o `backend`, se integra en `integracion` para las pruebas conjuntas y llega a `main` cuando se acepta. `main` contiene la versión final y es la que está desplegada.

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#cce5ff", "primaryTextColor": "#001d31", "primaryBorderColor": "#006194", "lineColor": "#006194", "fontFamily": "Segoe UI, Arial, sans-serif"}}}%%
flowchart LR
    F["funcionalidad/*"] -- "pull request" --> FE["frontend"]
    F -- "pull request" --> BE["backend"]
    FE --> I["integracion<br/>pruebas conjuntas"]
    BE --> I
    I -- "versión aceptada" --> M["main<br/>producción"]
```

<a name="limitaciones"></a>
<img src="docs/img/readme/seccion-19-limitaciones.svg" alt="19. Limitaciones conocidas" width="100%">

- Cada código enviado por WhatsApp tiene un costo aproximado de $0.16 MXN que cobra Meta; el SMS depende del plan de Firebase. Para pruebas en clase se usan números ficticios con código fijo.
- Las prácticas *Varias pantallas*, *Escribir* y *Mensajes* llegan con la carga de contenido en JSON; en el editor se pueden ver, pero todavía no se pueden crear.
- La aplicación instalable no guarda contenido para usarse sin internet (no tiene *service worker*).
- El paquete principal de JavaScript supera los 500 kB; Vite muestra un aviso al compilar.
- Los certificados son constancias de participación sin validez oficial.
- La prueba de usabilidad se hizo con solo dos personas y no se aplicó el cuestionario SUS ni se registraron los errores por tarea; las pruebas de accesibilidad y de carga también son parciales.

<a name="documentacion"></a>
<img src="docs/img/readme/seccion-20-documentacion.svg" alt="20. Documentación" width="100%">

| Documento | Contenido |
|---|---|
| [Contenido de los cursos](backend/data/) | Carga inicial y carga de Expoproyectos en formato JSON. |
| [Ejemplos de contenido](docs/contenido/) | Cursos, módulos y actividades de ejemplo en formato JSON. |
| [Colección de Bruno](docs/bruno/VivaTech%20API/) | Solicitudes de la API organizadas por área. |

<a name="equipo"></a>
<img src="docs/img/readme/seccion-21-equipo.svg" alt="21. Equipo" width="100%">

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="docs/img/readme/equipo-angel.svg" alt="" width="88"><br>
      <b>Mendez Garcia Angel De Jesus</b><br>
      <img src="https://img.shields.io/badge/Product_Owner_y_desarrollador-004870?style=flat-square" alt="Product Owner y desarrollador"><br>
      <sub>Requerimientos, backend, base de datos, integración y despliegue.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="docs/img/readme/equipo-melody.svg" alt="" width="88"><br>
      <b>Mendoza Jimenez Melody Nathalie</b><br>
      <img src="https://img.shields.io/badge/Scrum_Master_y_desarrolladora-006c4a?style=flat-square" alt="Scrum Master y desarrolladora"><br>
      <sub>Coordinación, diseño de la interfaz, frontend, contenido educativo y manual de usuario.</sub>
    </td>
  </tr>
</table>

<a name="licencia"></a>
<img src="docs/img/readme/seccion-licencia.svg" alt="Licencia" width="100%">

Proyecto académico desarrollado en el Instituto Tecnológico de Oaxaca para la materia Gestión de Proyectos de Software. No se distribuye con una licencia de código abierto; para reutilizar el código o el contenido, contacta a los autores.

---

<img src="docs/img/readme/pie.svg" alt="Viva Tech · Instituto Tecnológico de Oaxaca · Ingeniería en Sistemas Computacionales · 2026" width="100%">
