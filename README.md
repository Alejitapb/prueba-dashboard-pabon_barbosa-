# 🏥 VitaSalud IPS — Dashboard de gestión de citas

Dashboard web interactivo para la gestión y visualización de citas médicas de **VitaSalud IPS**. Permite consultar indicadores de atención, filtrar citas, visualizar información por especialidad y realizar acciones sobre los registros de la jornada.

## 🌐 Demo en línea

Puedes visualizar el proyecto aquí: [VitaSalud IPS — Dashboard](https://aquamarine-palmier-ba190f.netlify.app/))

## ✨ Funcionalidades

- 📊 Indicadores generales: citas totales, atendidas, pendientes y canceladas.
- 🔎 Búsqueda de pacientes y médicos.
- 🗂️ Filtros combinados por estado y especialidad.
- 📅 Visualización y organización de citas médicas.
- 👨‍⚕️ Carrusel y perfiles informativos de médicos.
- ❌ Cancelación de citas programadas con confirmación.
- 🔄 Actualización dinámica de indicadores y componentes.
- 📱 Interfaz adaptable a dispositivos móviles y escritorio.

## 🛠️ Tecnologías utilizadas

- **HTML5:** estructura y organización del contenido.
- **Tailwind CSS:** estilos y diseño adaptable.
- **JavaScript Vanilla:** lógica e interactividad mediante módulos ES6.
- **JSON:** almacenamiento de datos ficticios de las citas.
- **Lucide y DiceBear:** recursos gráficos e iconografía.

## 📁 Estructura del proyecto

```text
prueba-dashboard-vitasalud/
│
├── data/
│   └── citas.json
│
├── src/
│   └── src/
│       ├── css/
│       │   └── styles.css
│       │
│       └── js/
│           ├── appointments.js
│           ├── charts.js
│           ├── data.js
│           ├── doctors.js
│           ├── filters.js
│           ├── main.js
│           ├── statistics.js
│           ├── tailwind.config.js
│           ├── ui.js
│           └── avatars.js
│
├── .gitignore
├── DECISIONES.md
├── index.html
└── README.md
```

## 🚀 Ejecución del proyecto

El proyecto utiliza módulos ES6 y carga los datos desde un archivo JSON, por lo que debe ejecutarse mediante un servidor local.

1. Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

2. Ingresar a la carpeta:

```bash
cd prueba-dashboard-vitasalud
```

3. Iniciar el servidor local con Python:

```bash
python3 -m http.server 5500
```

4. Abrir en el navegador:

```text
http://localhost:5500
```

También puede ejecutarse desde GitHub Codespaces utilizando el puerto `5500`.

## 📌 Consideraciones

- **Datos ficticios:** todos los registros corresponden a información simulada y se utilizan exclusivamente con fines demostrativos.
- **Persistencia:** los cambios realizados durante la interacción se mantienen en memoria y se pierden al recargar la página.
- **Gráfico:** representa las citas pendientes por especialidad, considerando los estados «Programada» y «En atención», en lugar de todas las citas no canceladas solicitadas originalmente.
- **Perfil médico:** presenta información demostrativa y no incluye calificaciones de desempeño.
- **Recursos visuales:** se utilizan iniciales para los avatares de pacientes y recursos externos para la iconografía e ilustraciones de médicos.
- **Dependencias:** no requiere instalación de paquetes, frameworks ni bibliotecas adicionales de componentes.
- **Compatibilidad:** interfaz adaptable a diferentes resoluciones y diseñada considerando criterios de accesibilidad.

## 🤖 Uso de inteligencia artificial

Durante el desarrollo se utilizaron herramientas de inteligencia artificial como apoyo técnico y académico:

- **Claude (Anthropic):** apoyo en la generación de código, estructuración de módulos JavaScript, diseño de la interfaz y propuestas de implementación.
- **ChatGPT (OpenAI):** acompañamiento en la planificación del proyecto, explicación de funciones y conceptos de programación, revisión y documentación del código, resolución de dudas técnicas y orientación sobre Git y GitHub.

Ambas herramientas se utilizaron como asistentes de apoyo. Las propuestas generadas fueron revisadas, adaptadas e integradas durante el desarrollo, y el funcionamiento de las implementaciones fue validado por la desarrolladora.

---

**Proyecto académico — VitaSalud IPS**
