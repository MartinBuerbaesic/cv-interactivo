/**
 * ============================================================================
 * ARCHIVO ÚNICO DE DATOS Y TRADUCCIONES — CV INTERACTIVO MARTÍN BUERBA
 * ============================================================================
 * Edita este archivo para actualizar textos, experiencias, habilidades,
 * proyectos, certificaciones y traducciones (ES / EN) sin tocar el código.
 *
 * NOTA: Todos los campos marcados con "[COMPLETAR: ...]" indican datos
 * reales que debes rellenar con tu información exacta.
 * ============================================================================
 */

window.CV_DATA = {
  // Configuración general y enlaces
  meta: {
    initials: "MB",
    profilePhoto: "foto-martin.jpg",
    siteUrl: "https://martinbuerbaesic.github.io/cv-interactivo/mi-cv-interactivo/",
    ogImage: "[COMPLETAR: URL absoluta de imagen Open Graph, ej. https://martinbuerbaesic.github.io/cv-interactivo/mi-cv-interactivo/og-image.png]",
    cvPdfUrl: "[COMPLETAR: ruta o URL de tu CV en PDF, ej. ./cv-martin-buerba.pdf]",
    chatProxyUrl: "[COMPLETAR: URL de tu función serverless proxy (Cloudflare Worker / Vercel / Netlify)]",
    defaultLang: "es"
  },

  // Datos de contacto reales
  contact: {
    name: "Martín Buerba",
    fullName: "Martín Buerba Murias",
    city: "Madrid, España",
    email: "martin23.buerba@gmail.com",
    phoneDisplay: "629 585 469",
    phoneHref: "+34629585469",
    linkedin: "https://www.linkedin.com/in/martin-buerba-murias-a8294b318",
    github: "[COMPLETAR: enlace a tu perfil de GitHub si aplica]"
  },

  // Vídeos locales (rutas relativas a mi-cv-interactivo/)
  videos: {
    pitch: {
      src: "videos/pitch.mp4",
      poster: "[COMPLETAR: ruta opcional de imagen póster, ej. videos/pitch-poster.jpg]"
    },
    project: {
      src: "videos/proyecto.mp4",
      poster: "[COMPLETAR: ruta opcional de imagen póster, ej. videos/proyecto-poster.jpg]"
    },
    skills: {
      src: "videos/habilidades.mp4",
      poster: "[COMPLETAR: ruta opcional de imagen póster, ej. videos/habilidades-poster.jpg]"
    }
  },

  // Contenido bilingüe completo (ES / EN)
  translations: {
    es: {
      langCode: "es",
      pageTitle: "Martín Buerba — Finanzas, Data Science & Business Analytics",
      pageDescription: "CV interactivo de Martín Buerba Murias. Graduado en ADE (Finanzas) y estudiante de último año de Data Science en ESIC. Prácticas en Operaciones en Allianz.",
      nav: {
        subtitle: "Finanzas & Data Science",
        about: "Sobre mí",
        workflow: "Cómo trabajo",
        experience: "Experiencia",
        skills: "Habilidades",
        projects: "Proyectos",
        education: "Educación",
        contact: "Contacto",
        askBtn: "Pregunta sobre mi perfil",
        cmdHint: "Paleta de comandos (Ctrl+K / ⌘K)"
      },
      hero: {
        eyebrow: "MADRID · FINANZAS & DATA SCIENCE · ALLIANZ",
        headline: "Hola, soy Martín.",
        summary: "Graduado en ADE (especialización en Finanzas) y estudiante de último año de Data Science en ESIC University. Actualmente en prácticas en el Departamento de Operaciones de Allianz, combinando visión estratégica financiera con análisis de datos y modelos predictivos.",
        ctaChat: "Pregunta sobre mi perfil",
        ctaCv: "Descargar CV (PDF)",
        videoLabel: "Elevator Pitch en vídeo",
        videoPlay: "Reproducir vídeo",
        videoPause: "Pausar vídeo",
        videoMute: "Silenciar",
        videoUnmute: "Activar sonido",
        storyPrev: "Diapositiva anterior",
        storyNext: "Siguiente diapositiva",
        storyPause: "Pausar carrusel",
        storyPlay: "Reanudar carrusel",
        scrollFull: "Ver la web completa"
      },
      stories: [
        {
          eyebrow: "01 · PERFIL",
          title: "Finanzas + Data Science",
          text: "Doble perfil analítico que une la gestión financiera (ADE Finanzas) con la ciencia de datos y el Business Intelligence."
        },
        {
          eyebrow: "02 · EXPERIENCIA ACTUAL",
          title: "Operaciones en Allianz",
          text: "Prácticas extracurriculares en el Departamento de Operaciones, optimizando procesos mediante análisis de datos."
        },
        {
          eyebrow: "03 · INNOVACIÓN E IA",
          title: "Proyecto NeoTec — Silver Economy Agency",
          text: "Consultoría comercial e IA: análisis cuantitativo de mercado, KPIs y cuadros de mando para dirección."
        },
        {
          eyebrow: "04 · FORMACIÓN",
          title: "ESIC University — Madrid",
          text: "Graduado en ADE (Finanzas) y cursando último año del Grado Superior en Data Science."
        },
        {
          eyebrow: "05 · INTERNACIONAL",
          title: "Erasmus en ICHEC Bruselas",
          text: "Estancia académica internacional enfocada en negocios, gestión y entornos multiculturales."
        },
        {
          eyebrow: "06 · CERTIFICACIONES",
          title: "Microsoft Certified",
          text: "Excel 2019 Expert, Excel 2019 Associate y Microsoft Certified: Azure Fundamentals."
        },
        {
          eyebrow: "07 · STACK TÉCNICO",
          title: "Python, RStudio, Power BI y Tableau",
          text: "De la limpieza y modelado predictivo de datos hasta cuadros de mando ejecutivos para tomar decisiones."
        }
      ],
      about: {
        eyebrow: "QUIÉN SOY",
        title: "Sobre mí",
        lead: "Perfil analítico e internacional altamente orientado hacia los sectores de banca corporativa, análisis financiero y consultoría estratégica.",
        p1: "Apasionado por la resolución de problemas de negocio complejos, la planificación estratégica y la optimización de procesos mediante el análisis de datos masivos y modelos predictivos.",
        p2: "Compagino mi último año del Grado Superior en Data Science en ESIC University con prácticas extracurriculares en el Departamento de Operaciones de Allianz en Madrid, aportando rigor financiero y dominio de herramientas de Business Intelligence.",
        metrics: [
          { value: "2", label: "Grados universitarios", sub: "ADE (Finanzas) y Data Science en ESIC" },
          { value: "2", label: "Experiencias profesionales", sub: "Allianz y Silver Economy Agency (NeoTec)" },
          { value: "3", label: "Certificaciones Microsoft", sub: "Excel Expert, Excel Associate y Azure" },
          { value: "2", label: "Idiomas", sub: "Español nativo e Inglés B2 internacional" }
        ],
        pillarsTitle: "Pilares profesionales",
        pillars: [
          {
            icon: "briefcase",
            title: "Finanzas y estrategia",
            desc: "Análisis financiero, planificación estratégica, modelos de negocio y control de gestión orientados a banca corporativa y consultoría."
          },
          {
            icon: "cpu",
            title: "Data Science y modelos predictivos",
            desc: "Análisis cuantitativo de datos masivos y desarrollo de modelos predictivos con Python, RStudio y bases en Microsoft Azure."
          },
          {
            icon: "barChart",
            title: "BI y visualización",
            desc: "Diseño de KPIs, informes funcionales y cuadros de mando ejecutivos en Power BI, Tableau y Excel Avanzado para la toma de decisiones."
          }
        ],
        pitchVideoEyebrow: "ELEVATOR PITCH",
        pitchVideoTitle: "Presentación en 60 segundos",
        pitchVideoDesc: "Quién soy, cómo combino finanzas y ciencia de datos, y qué valor aporto desde el primer día.",
        videoTitle: "Soft Skills en vídeo",
        videoDesc: "Mi enfoque sobre pensamiento estratégico, comunicación corporativa, trabajo en equipo y adaptabilidad internacional."
      },
      workflow: {
        eyebrow: "METODOLOGÍA",
        title: "Cómo trabajo",
        subtitle: "Flujo de trabajo de extremo a extremo aplicado en proyectos como NeoTec (Silver Economy Agency) y Operaciones en Allianz.",
        phaseCounterLabel: "Fase",
        ofLabel: "de",
        prevBtn: "Anterior",
        nextBtn: "Siguiente",
        detailLabel: "Detalle de la fase",
        phases: [
          {
            num: "01",
            title: "Datos de origen",
            short: "Captura de mercado y operativa",
            tags: ["Bases de datos de mercado", "Datos operativos", "[COMPLETAR: fuente exacta Allianz/NeoTec]"],
            description: "Recopilación y estructuración de bases de datos cuantitativas de mercado (Proyecto NeoTec) y registros operativos internos (Allianz) asegurando la trazabilidad.",
            specs: [
              "Identificación de variables clave de negocio y KPIs de rendimiento.",
              "Extracción de fuentes internas y de mercado [COMPLETAR: formato/origen, ej. SQL, CSV, ERP].",
              "Validación inicial de cobertura y calidad del dato [COMPLETAR: volumen aproximado]."
            ]
          },
          {
            num: "02",
            title: "Limpieza y análisis",
            short: "Python, RStudio y Excel avanzado",
            tags: ["Python", "RStudio", "Excel Avanzado"],
            description: "Depuración de inconsistencias, transformación de variables y análisis exploratorio cuantitativo para detectar tendencias sectoriales y cuellos de botella.",
            specs: [
              "Tratamiento de valores nulos, duplicados y normalización con Python y RStudio.",
              "Modelado tabular y auditoría rápida mediante Excel Avanzado (certificación Expert).",
              "Detección de oportunidades de negocio emergentes y patrones operativos."
            ]
          },
          {
            num: "03",
            title: "Modelo predictivo",
            short: "IA y optimización de procesos",
            tags: ["Modelos predictivos", "IA aplicada", "Big Data"],
            description: "Aplicación de modelos estadísticos y de Inteligencia Artificial para anticipar comportamientos, priorizar oportunidades comerciales y optimizar procesos.",
            specs: [
              "Aplicación de modelos de IA en el desarrollo estratégico del proyecto NeoTec.",
              "Evaluación de métricas de precisión y ajuste [COMPLETAR: algoritmo / métrica utilizada].",
              "Traducción de las salidas del modelo a escenarios de negocio accionables."
            ]
          },
          {
            num: "04",
            title: "Dashboard y decisión",
            short: "Power BI, Tableau y KPIs",
            tags: ["Power BI", "Tableau", "KPIs y cuadros de mando"],
            description: "Construcción de cuadros de mando visuales e informes funcionales para dar soporte directo a las decisiones estratégicas de la dirección.",
            specs: [
              "Diseño de cuadros de mando ejecutivos interactivos en Power BI y Tableau.",
              "Seguimiento continuo de KPIs financieros, comerciales y de operaciones.",
              "Presentación ejecutiva de hallazgos e impacto [COMPLETAR: ejemplo de decisión o mejora lograda]."
            ]
          }
        ]
      },
      experience: {
        eyebrow: "TRAYECTORIA",
        title: "Experiencia y formación en el tiempo",
        subtitle: "Explora mi recorrido profesional y académico en la línea temporal interactiva.",
        filters: {
          all: "Todo",
          work: "Trabajo",
          education: "Estudios"
        },
        todayLabel: "HOY",
        currentBadge: "Puesto actual",
        responsibilitiesTitle: "Responsabilidades y competencias principales",
        copyLinkBtn: "Copiar enlace",
        copiedBtn: "¡Enlace copiado!",
        items: [
          {
            id: "allianz",
            type: "work",
            city: "madrid",
            org: "Allianz",
            role: "Prácticas Extracurriculares — Departamento de Operaciones",
            location: "Madrid, España",
            isCurrent: true,
            startDate: "[COMPLETAR: inicio en Allianz, ej. 2026-09]",
            endDate: "Actual",
            periodDisplay: "[COMPLETAR: Mes Año] — Actualidad",
            durationDisplay: "[COMPLETAR: duración calculada al añadir fecha inicio]",
            timelineStart: 2026.5,
            timelineEnd: 2026.95,
            description: "Prácticas extracurriculares en el Departamento de Operaciones, compaginadas con el último año del Grado Superior en Data Science en ESIC University.",
            checks: [
              "Optimización de procesos operativos internos.",
              "Análisis de datos para soporte operativo y seguimiento.",
              "Trabajo en equipo multidisciplinar y comunicación corporativa.",
              "[COMPLETAR: 1-2 logros o tareas específicas realizadas en Allianz]"
            ],
            tags: ["Optimización de procesos", "Análisis de datos", "Trabajo en equipo", "Comunicación corporativa"]
          },
          {
            id: "neotec-silver-economy",
            type: "work",
            city: "madrid",
            org: "Silver Economy Agency S.L.",
            role: "Prácticas en Consultoría Comercial e Inteligencia Artificial (Proyecto NeoTec)",
            location: "Madrid, España",
            isCurrent: false,
            startDate: "[COMPLETAR: inicio en Silver Economy]",
            endDate: "[COMPLETAR: fin en Silver Economy]",
            periodDisplay: "[COMPLETAR: Mes Año — Mes Año]",
            durationDisplay: "[COMPLETAR: duración en meses]",
            timelineStart: 2025.0,
            timelineEnd: 2026.0,
            description: "Colaboración activa en el desarrollo estratégico y despliegue del proyecto de innovación tecnológica NeoTec, aplicando modelos de Inteligencia Artificial para la optimización de procesos comerciales.",
            checks: [
              "Análisis cuantitativo de bases de datos de mercado para identificar oportunidades de negocio emergentes, KPIs de rendimiento y tendencias sectoriales.",
              "Aplicación de modelos de Inteligencia Artificial para optimizar procesos comerciales dentro del proyecto NeoTec.",
              "Diseño de informes funcionales y cuadros de mando visuales (Power BI, Tableau, Excel Avanzado) para soporte directo a las decisiones de la dirección."
            ],
            tags: ["Modelos de IA", "Análisis cuantitativo", "Power BI", "Tableau", "Excel Avanzado", "KPIs y cuadros de mando"]
          },
          {
            id: "esic-data-science",
            type: "education",
            city: "madrid",
            org: "ESIC University",
            role: "Grado Superior en Data Science",
            location: "Madrid, España",
            isCurrent: true,
            startDate: "[COMPLETAR: año inicio Data Science]",
            endDate: "Último año en curso",
            periodDisplay: "[COMPLETAR: Año inicio] — En curso (Último año)",
            durationDisplay: "[COMPLETAR: duración]",
            timelineStart: 2024.7,
            timelineEnd: 2026.95,
            description: "Formación superior orientada a la ciencia de datos, ingeniería analítica, modelos predictivos y Business Intelligence aplicada a entornos de negocio.",
            checks: [
              "Ciencia de datos y programación analítica con Python y RStudio.",
              "Análisis de datos masivos (Big Data) y construcción de modelos predictivos.",
              "Business Intelligence y visualización estratégica de datos."
            ],
            tags: ["Data Science", "Big Data", "Modelos predictivos", "Business Intelligence", "Python", "RStudio"]
          },
          {
            id: "esic-ade-finanzas",
            type: "education",
            city: "madrid",
            org: "ESIC University",
            role: "Grado en Administración y Dirección de Empresas (ADE) — Especialización en Finanzas",
            location: "Madrid, España",
            isCurrent: false,
            startDate: "[COMPLETAR: año inicio ADE]",
            endDate: "[COMPLETAR: año graduación ADE]",
            periodDisplay: "[COMPLETAR: Año inicio — Año fin] (Graduado)",
            durationDisplay: "[COMPLETAR: duración, ej. 4 años]",
            timelineStart: 2020.7,
            timelineEnd: 2024.5,
            description: "Grado universitario en ADE con especialización en Finanzas, enfocado en la toma de decisiones corporativas, valoración, estrategia y control financiero.",
            checks: [
              "Análisis financiero corporativo y valoración de decisiones empresariales.",
              "Planificación estratégica y diseño de modelos de negocio.",
              "Control de gestión y optimización de la rentabilidad."
            ],
            tags: ["Análisis financiero", "Planificación estratégica", "Modelos de negocio", "Control de gestión"]
          },
          {
            id: "ichec-erasmus",
            type: "education",
            city: "bruselas",
            org: "ICHEC Business and Management School",
            role: "Programa de Intercambio Internacional (Erasmus)",
            location: "Bruselas, Bélgica",
            isCurrent: false,
            startDate: "[COMPLETAR: mes/año inicio Erasmus]",
            endDate: "[COMPLETAR: mes/año fin Erasmus]",
            periodDisplay: "[COMPLETAR: Mes Año — Mes Año] (Cuatrimestre)",
            durationDisplay: "1 cuatrimestre",
            timelineStart: 2023.1,
            timelineEnd: 2023.5,
            description: "Estancia académica cuatrimestral en Bruselas enfocada en negocios y gestión internacional en un entorno universitario multicultural.",
            checks: [
              "Asignaturas de dirección y gestión internacional de empresas en inglés.",
              "Adaptabilidad en entornos multiculturales y trabajo en equipo internacional.",
              "Competencia profesional completa en inglés."
            ],
            tags: ["Negocios internacionales", "Adaptabilidad internacional", "Inglés B2"]
          },
          {
            id: "colegio-estudio",
            type: "education",
            city: "madrid",
            org: "Colegio Estudio",
            role: "Bachillerato en Ciencias Sociales",
            location: "Madrid, España",
            isCurrent: false,
            startDate: "[COMPLETAR: año inicio Bachillerato]",
            endDate: "[COMPLETAR: año fin Bachillerato]",
            periodDisplay: "[COMPLETAR: Año inicio — Año fin]",
            durationDisplay: "2 años",
            timelineStart: 2018.7,
            timelineEnd: 2020.5,
            description: "Formación preuniversitaria en la rama de Ciencias Sociales y Economía en Madrid.",
            checks: [
              "Base analítica en economía, matemáticas aplicadas y ciencias sociales."
            ],
            tags: ["Ciencias Sociales", "Economía"]
          }
        ]
      },
      europeMap: {
        eyebrow: "MOVILIDAD INTERNACIONAL",
        title: "Estudiando y trabajando por Europa",
        subtitle: "Trayectoria académica y profesional entre Madrid y Bruselas.",
        askAiBtn: "Pregúntale a la IA",
        cities: [
          {
            id: "madrid",
            name: "Madrid, España",
            badge: "Base académica y profesional",
            summary: "Centro de mi formación universitaria en finanzas y ciencia de datos, así como de mi trayectoria profesional actual.",
            milestones: [
              "Prácticas en Operaciones — Allianz (Actual)",
              "Prácticas Consultoría Comercial e IA (NeoTec) — Silver Economy Agency S.L.",
              "Grado Superior en Data Science — ESIC University (Último año)",
              "Grado en ADE (Especialización Finanzas) — ESIC University (Graduado)",
              "Bachillerato en Ciencias Sociales — Colegio Estudio"
            ],
            aiPrompt: "Cuéntame en detalle qué estudió y en qué empresas ha trabajado Martín en Madrid."
          },
          {
            id: "bruselas",
            name: "Bruselas, Bélgica",
            badge: "Experiencia Erasmus",
            summary: "Estancia académica cuatrimestral en ICHEC Business and Management School ([COMPLETAR: fechas exactas del Erasmus]).",
            milestones: [
              "Programa de Intercambio Internacional (Erasmus) — ICHEC",
              "Enfoque en negocios y gestión internacional",
              "Inmersión multicultural y refuerzo de inglés profesional"
            ],
            aiPrompt: "¿Qué le aportó a Martín su intercambio Erasmus en ICHEC Bruselas?"
          }
        ]
      },
      skills: {
        eyebrow: "COMPETENCIAS",
        title: "Habilidades",
        subtitle: "Pulsa cualquier habilidad para resaltar las experiencias y proyectos donde la he aplicado.",
        allLabel: "Todas",
        positionsSingular: "experiencia",
        positionsPlural: "experiencias",
        highlightedBanner: "Mostrando experiencias relacionadas con:",
        clearHighlightBtn: "Quitar filtro de habilidad",
        categories: [
          { id: "all", label: "Todas" },
          { id: "data", label: "Data Science y Programación" },
          { id: "finance", label: "Finanzas y Negocio" },
          { id: "bi", label: "BI y Visualización" },
          { id: "soft", label: "Soft skills" }
        ],
        items: [
          { id: "python", name: "Python", category: "data", level: "[COMPLETAR: Intermedio / Avanzado]", expIds: ["esic-data-science", "neotec-silver-economy"] },
          { id: "rstudio", name: "RStudio", category: "data", level: "[COMPLETAR: Intermedio / Avanzado]", expIds: ["esic-data-science"] },
          { id: "powerbi", name: "Power BI", category: "bi", level: "[COMPLETAR: Intermedio / Avanzado]", expIds: ["neotec-silver-economy", "esic-data-science"] },
          { id: "tableau", name: "Tableau", category: "bi", level: "[COMPLETAR: Intermedio / Avanzado]", expIds: ["neotec-silver-economy", "esic-data-science"] },
          { id: "excel", name: "Excel avanzado", category: "bi", level: "Experto (Cert. Microsoft 2019 Expert)", expIds: ["neotec-silver-economy", "allianz", "esic-ade-finanzas"] },
          { id: "azure", name: "Azure", category: "data", level: "Certificado Azure Fundamentals", expIds: ["esic-data-science"] },
          { id: "predictive", name: "Modelos predictivos", category: "data", level: "[COMPLETAR: Intermedio / Avanzado]", expIds: ["esic-data-science", "neotec-silver-economy"] },
          { id: "bigdata", name: "Big Data", category: "data", level: "[COMPLETAR: Intermedio / Avanzado]", expIds: ["esic-data-science"] },
          { id: "finanalysis", name: "Análisis financiero", category: "finance", level: "[COMPLETAR: Avanzado / Experto]", expIds: ["esic-ade-finanzas"] },
          { id: "strategy", name: "Planificación estratégica", category: "finance", level: "[COMPLETAR: Intermedio / Avanzado]", expIds: ["esic-ade-finanzas", "neotec-silver-economy"] },
          { id: "ctrlmgmt", name: "Control de gestión", category: "finance", level: "[COMPLETAR: Intermedio / Avanzado]", expIds: ["esic-ade-finanzas"] },
          { id: "kpis", name: "KPIs y cuadros de mando", category: "bi", level: "[COMPLETAR: Avanzado]", expIds: ["neotec-silver-economy", "allianz"] },
          { id: "comm", name: "Comunicación corporativa", category: "soft", level: "[COMPLETAR: Avanzado]", expIds: ["allianz", "neotec-silver-economy"] },
          { id: "teamwork", name: "Trabajo en equipo", category: "soft", level: "[COMPLETAR: Avanzado]", expIds: ["allianz", "ichec-erasmus"] },
          { id: "adaptability", name: "Adaptabilidad internacional", category: "soft", level: "[COMPLETAR: Avanzado]", expIds: ["ichec-erasmus"] }
        ]
      },
      projects: {
        eyebrow: "CASOS DE USO",
        title: "Proyectos",
        subtitle: "Aplicación práctica de analítica de datos, Inteligencia Artificial y estrategia comercial.",
        problemLabel: "Problema",
        solutionLabel: "Solución",
        resultLabel: "Resultado",
        toolsLabel: "Herramientas",
        linkLabel: "Ver recurso",
        items: [
          {
            id: "proj-neotec",
            title: "Proyecto NeoTec — Silver Economy Agency S.L.",
            badge: "IA & Consultoría Comercial",
            hasVideo: false,
            problem: "Necesidad de optimizar procesos comerciales y detectar oportunidades emergentes en bases de datos de mercado complejas para orientar las decisiones de dirección.",
            solution: "Aplicación de modelos de Inteligencia Artificial para optimización comercial, análisis cuantitativo de bases de datos de mercado y diseño de informes funcionales y cuadros de mando visuales.",
            result: "Soporte directo a la dirección mediante KPIs de rendimiento y detección de tendencias sectoriales. [COMPLETAR: añadir métrica de impacto cuantitativo obtenida en NeoTec]",
            tools: ["Modelos de IA", "Power BI", "Tableau", "Excel Avanzado", "KPIs"],
            linkUrl: "",
            linkText: ""
          },
          {
            id: "proj-destacado",
            title: "[COMPLETAR: Título de tu Proyecto Destacado (vídeo)]",
            badge: "Proyecto Destacado · Vídeo",
            hasVideo: true,
            videoKey: "project",
            problem: "[COMPLETAR: Describe el problema de negocio o de datos que resuelve el proyecto mostrado en proyecto.mp4]",
            solution: "[COMPLETAR: Describe el análisis, modelo o dashboard implementado en este proyecto]",
            result: "[COMPLETAR: Indica el resultado o impacto conseguido en este proyecto]",
            tools: ["[COMPLETAR: Python / Power BI / SQL / etc.]"],
            linkUrl: "[COMPLETAR: URL de GitHub o demo si existe]",
            linkText: "Ver repositorio / demo"
          }
        ]
      },
      education: {
        eyebrow: "FORMACIÓN Y CREDENCIALES",
        title: "Educación y certificaciones",
        subtitle: "Sólida base universitaria en Finanzas y Data Science respaldada por certificaciones oficiales Microsoft.",
        degreesTitle: "Titulaciones universitarias y estancias",
        achievementsLabel: "Áreas clave y logros",
        featuredCertBadge: "Certificado oficial",
        featuredCertLinkText: "Ver temario oficial en Microsoft Learn",
        otherCertsTitle: "Cursos, certificaciones e idiomas",
        degrees: [
          {
            title: "Grado Superior en Data Science",
            institution: "ESIC University — Madrid",
            dates: "[COMPLETAR: Año inicio] — En curso (Último año)",
            description: "Especialización técnica en analítica avanzada, ciencia de datos y Business Intelligence.",
            achievements: [
              "Ciencia de datos y análisis de datos masivos",
              "Desarrollo de modelos predictivos y Business Intelligence",
              "[COMPLETAR: logro o proyecto destacado del grado]"
            ],
            certChips: ["Python", "RStudio", "Modelos Predictivos", "BI"]
          },
          {
            title: "Grado en ADE — Especialización en Finanzas",
            institution: "ESIC University — Madrid",
            dates: "[COMPLETAR: Año inicio — Año graduación] (Graduado)",
            description: "Formación empresarial con foco en finanzas corporativas, estrategia y control de gestión.",
            achievements: [
              "Análisis financiero y control de gestión",
              "Planificación estratégica y modelos de negocio",
              "[COMPLETAR: tema de TFG o logro académico si aplica]"
            ],
            certChips: ["Finanzas", "Estrategia", "Control de Gestión"]
          },
          {
            title: "Programa de Intercambio Internacional (Erasmus)",
            institution: "ICHEC Business and Management School — Bruselas, Bélgica",
            dates: "[COMPLETAR: Fechas de estancia cuatrimestral]",
            description: "Estancia académica cuatrimestral enfocada en negocios y gestión internacional.",
            achievements: [
              "Gestión internacional en entorno multicultural",
              "Competencia profesional en inglés"
            ],
            certChips: ["Erasmus", "International Business"]
          },
          {
            title: "Bachillerato en Ciencias Sociales",
            institution: "Colegio Estudio — Madrid",
            dates: "[COMPLETAR: Año inicio — Año fin]",
            description: "Educación secundaria superior en Madrid.",
            achievements: [
              "Rama de Ciencias Sociales y Economía"
            ],
            certChips: ["Ciencias Sociales"]
          }
        ],
        featuredCert: {
          title: "Microsoft Certified: Excel 2019 Expert",
          issuer: "Microsoft",
          date: "[COMPLETAR: año obtención]",
          description: "Acredita el dominio experto en funciones avanzadas de análisis financiero, automatización de libros, tablas dinámicas complejas y modelado de datos en Microsoft Excel.",
          syllabusUrl: "https://learn.microsoft.com/es-es/credentials/certifications/mos-excel-expert-2019/",
          credentialUrl: "[COMPLETAR: enlace a tu credencial verificable si la tienes]"
        },
        otherCerts: [
          {
            title: "Microsoft Certified: Azure Fundamentals",
            issuer: "Microsoft",
            meta: "Cloud y arquitectura base en Azure",
            url: "https://learn.microsoft.com/es-es/credentials/certifications/azure-fundamentals/"
          },
          {
            title: "Microsoft Certified: Excel 2019 Associate",
            issuer: "Microsoft",
            meta: "Competencia profesional en hojas de cálculo",
            url: "https://learn.microsoft.com/es-es/credentials/certifications/mos-excel-associate-2019/"
          },
          {
            title: "Español — Nativo",
            issuer: "Idioma",
            meta: "Lengua materna",
            url: ""
          },
          {
            title: "Inglés — B2",
            issuer: "Idioma",
            meta: "Competencia profesional completa / Experiencia académica internacional (Erasmus ICHEC)",
            url: ""
          }
        ]
      },
      contactSection: {
        eyebrow: "CONECTEMOS",
        title: "Contacto",
        subtitle: "Disponible para oportunidades en banca corporativa, análisis financiero, consultoría estratégica y analítica de datos.",
        copyEmailBtn: "Copiar email",
        emailCopied: "¡Copiado!",
        callBtn: "Llamar ahora",
        linkedinBtn: "Abrir LinkedIn",
        cvBtn: "Descargar CV (PDF)",
        finalCtaTitle: "¿Tienes alguna pregunta rápida sobre mi perfil?",
        finalCtaDesc: "Mi asistente virtual conoce todo mi currículum y puede responder al instante sobre mi experiencia en Allianz, NeoTec, formación o herramientas.",
        finalCtaBtn: "Abrir chat con IA"
      },
      chat: {
        title: "Pregunta sobre mi perfil",
        subtitleOnline: "Asistente IA · Responde con datos reales de mi CV",
        subtitleOffline: "Modo consulta rápida (sin conexión IA)",
        welcome: "¡Hola! Soy el asistente virtual de Martín Buerba. Pregúntame cualquier duda sobre su experiencia en Allianz o Silver Economy (NeoTec), su formación en ADE y Data Science, o sus competencias técnicas.",
        inputPlaceholder: "Escribe tu pregunta sobre Martín…",
        sendBtn: "Enviar",
        clearBtn: "Limpiar",
        closeLabel: "Cerrar chat",
        floatingLabel: "Pregunta sobre mi perfil (pulsa /)",
        suggestions: [
          "¿Qué hizo en Allianz?",
          "¿Qué sabe de Power BI?",
          "¿Por qué contratarle?"
        ],
        offlineNotice: "El servicio de IA en vivo no está configurado o no responde ahora. Estoy respondiendo usando respuestas verificadas de mi perfil:"
      },
      cmdPalette: {
        placeholder: "Escribe un comando o busca una sección…",
        empty: "No se encontraron resultados.",
        escHint: "ESC para cerrar",
        items: [
          { id: "go-about", label: "Ir a Sobre mí", group: "Secciones", action: "scroll", target: "#sobre-mi" },
          { id: "go-workflow", label: "Ir a Cómo trabajo", group: "Secciones", action: "scroll", target: "#como-trabajo" },
          { id: "go-exp", label: "Ir a Experiencia", group: "Secciones", action: "scroll", target: "#experiencia" },
          { id: "go-map", label: "Ir a Mapa Europa", group: "Secciones", action: "scroll", target: "#europa" },
          { id: "go-skills", label: "Ir a Habilidades", group: "Secciones", action: "scroll", target: "#habilidades" },
          { id: "go-projects", label: "Ir a Proyectos", group: "Secciones", action: "scroll", target: "#proyectos" },
          { id: "go-edu", label: "Ir a Educación", group: "Secciones", action: "scroll", target: "#educacion" },
          { id: "go-contact", label: "Ir a Contacto", group: "Secciones", action: "scroll", target: "#contacto" },
          { id: "act-chat", label: "Abrir chat IA (Pregunta sobre mi perfil)", group: "Acciones", action: "openChat" },
          { id: "act-copy-email", label: "Copiar email (martin23.buerba@gmail.com)", group: "Acciones", action: "copyEmail" },
          { id: "act-cv", label: "Descargar CV en PDF", group: "Acciones", action: "downloadCv" },
          { id: "act-lang", label: "Cambiar idioma (ES / EN)", group: "Acciones", action: "toggleLang" }
        ]
      },
      footer: {
        copyright: "© 2026 Martín Buerba Murias · Madrid, España",
        backToTop: "Volver arriba"
      }
    },

    en: {
      langCode: "en",
      pageTitle: "Martín Buerba — Finance, Data Science & Business Analytics",
      pageDescription: "Interactive CV of Martín Buerba Murias. Business Administration (Finance) graduate and final-year Data Science student at ESIC. Operations Intern at Allianz.",
      nav: {
        subtitle: "Finance & Data Science",
        about: "About",
        workflow: "How I work",
        experience: "Experience",
        skills: "Skills",
        projects: "Projects",
        education: "Education",
        contact: "Contact",
        askBtn: "Ask about my profile",
        cmdHint: "Command palette (Ctrl+K / ⌘K)"
      },
      hero: {
        eyebrow: "MADRID · FINANCE & DATA SCIENCE · ALLIANZ",
        headline: "Hi, I'm Martín.",
        summary: "Business Administration graduate (Finance major) and final-year Data Science student at ESIC University. Currently an Operations Intern at Allianz, bridging financial strategy with data analytics and predictive modeling.",
        ctaChat: "Ask about my profile",
        ctaCv: "Download CV (PDF)",
        videoLabel: "Elevator Pitch Video",
        videoPlay: "Play video",
        videoPause: "Pause video",
        videoMute: "Mute",
        videoUnmute: "Unmute",
        storyPrev: "Previous slide",
        storyNext: "Next slide",
        storyPause: "Pause carousel",
        storyPlay: "Resume carousel",
        scrollFull: "Explore full CV"
      },
      stories: [
        {
          eyebrow: "01 · PROFILE",
          title: "Finance + Data Science",
          text: "Dual analytical profile combining corporate finance (ADE) with data science and Business Intelligence."
        },
        {
          eyebrow: "02 · CURRENT ROLE",
          title: "Operations at Allianz",
          text: "Extracurricular internship in the Operations Department, optimizing workflows through data analysis."
        },
        {
          eyebrow: "03 · AI & INNOVATION",
          title: "NeoTec Project — Silver Economy Agency",
          text: "Commercial & AI consulting: quantitative market analysis, KPIs, and executive dashboards."
        },
        {
          eyebrow: "04 · EDUCATION",
          title: "ESIC University — Madrid",
          text: "B.A. in Business Administration (Finance) and final-year Higher Degree in Data Science."
        },
        {
          eyebrow: "05 · INTERNATIONAL",
          title: "Erasmus at ICHEC Brussels",
          text: "International semester focused on global business management and multicultural teamwork."
        },
        {
          eyebrow: "06 · CERTIFICATIONS",
          title: "Microsoft Certified",
          text: "Excel 2019 Expert, Excel 2019 Associate, and Microsoft Certified: Azure Fundamentals."
        },
        {
          eyebrow: "07 · TECH STACK",
          title: "Python, RStudio, Power BI & Tableau",
          text: "From data cleaning and predictive models to decision-ready executive dashboards."
        }
      ],
      about: {
        eyebrow: "WHO I AM",
        title: "About me",
        lead: "Analytical and internationally minded profile strongly focused on corporate banking, financial analysis, and strategic consulting.",
        p1: "Passionate about solving complex business problems, strategic planning, and process optimization through large-scale data analysis and predictive modeling.",
        p2: "I combine my final year of Data Science at ESIC University with an Operations Internship at Allianz in Madrid, bringing financial rigor and Business Intelligence expertise.",
        metrics: [
          { value: "2", label: "University degrees", sub: "Business Admin (Finance) & Data Science" },
          { value: "2", label: "Work experiences", sub: "Allianz & Silver Economy Agency (NeoTec)" },
          { value: "3", label: "Microsoft certifications", sub: "Excel Expert, Excel Associate & Azure" },
          { value: "2", label: "Languages", sub: "Native Spanish & B2 International English" }
        ],
        pillarsTitle: "Core pillars",
        pillars: [
          {
            icon: "briefcase",
            title: "Finance & Strategy",
            desc: "Financial analysis, strategic planning, business modeling, and management control oriented to corporate banking and consulting."
          },
          {
            icon: "cpu",
            title: "Data Science & Predictive Models",
            desc: "Quantitative analysis of large datasets and predictive modeling with Python, RStudio, and Microsoft Azure fundamentals."
          },
          {
            icon: "barChart",
            title: "BI & Visualization",
            desc: "Design of KPIs, functional reports, and executive dashboards in Power BI, Tableau, and Advanced Excel for decision-making."
          }
        ],
        pitchVideoEyebrow: "ELEVATOR PITCH",
        pitchVideoTitle: "60-second introduction",
        pitchVideoDesc: "Who I am, how I bridge finance and data science, and the value I bring from day one.",
        videoTitle: "Soft Skills Video",
        videoDesc: "My perspective on strategic thinking, corporate communication, teamwork, and international adaptability."
      },
      workflow: {
        eyebrow: "METHODOLOGY",
        title: "How I work",
        subtitle: "End-to-end analytical workflow applied in projects like NeoTec (Silver Economy Agency) and Operations at Allianz.",
        phaseCounterLabel: "Phase",
        ofLabel: "of",
        prevBtn: "Previous",
        nextBtn: "Next",
        detailLabel: "Phase detail",
        phases: [
          {
            num: "01",
            title: "Source data",
            short: "Market & operational capture",
            tags: ["Market databases", "Operational records", "[COMPLETAR: exact source Allianz/NeoTec]"],
            description: "Collection and structuring of quantitative market databases (NeoTec) and internal operational logs (Allianz) ensuring full traceability.",
            specs: [
              "Identification of key business variables and performance KPIs.",
              "Extraction from internal and market sources [COMPLETAR: format/source].",
              "Initial data quality and coverage validation [COMPLETAR: approximate volume]."
            ]
          },
          {
            num: "02",
            title: "Cleaning & analysis",
            short: "Python, RStudio & Advanced Excel",
            tags: ["Python", "RStudio", "Advanced Excel"],
            description: "Handling inconsistencies, feature transformation, and exploratory quantitative analysis to uncover industry trends and operational bottlenecks.",
            specs: [
              "Missing value handling, deduplication, and normalization in Python and RStudio.",
              "Fast tabular modeling and auditing with Advanced Excel (Expert certified).",
              "Detection of emerging business opportunities and operational patterns."
            ]
          },
          {
            num: "03",
            title: "Predictive model",
            short: "Applied AI & process optimization",
            tags: ["Predictive models", "Applied AI", "Big Data"],
            description: "Applying statistical and Artificial Intelligence models to forecast behavior, prioritize commercial opportunities, and streamline operations.",
            specs: [
              "Deployment of AI models in the strategic roadmap of the NeoTec project.",
              "Accuracy evaluation and model tuning [COMPLETAR: algorithm / metric used].",
              "Translating model outputs into actionable business scenarios."
            ]
          },
          {
            num: "04",
            title: "Dashboard & decision",
            short: "Power BI, Tableau & KPIs",
            tags: ["Power BI", "Tableau", "KPIs & Dashboards"],
            description: "Building visual dashboards and functional reports to directly support executive strategic decision-making.",
            specs: [
              "Interactive executive dashboards built in Power BI and Tableau.",
              "Continuous tracking of financial, commercial, and operational KPIs.",
              "Executive storytelling of findings and impact [COMPLETAR: example decision or improvement]."
            ]
          }
        ]
      },
      experience: {
        eyebrow: "CAREER & EDUCATION",
        title: "Experience & academic timeline",
        subtitle: "Explore my professional and academic path along the interactive timeline.",
        filters: {
          all: "All",
          work: "Work",
          education: "Education"
        },
        todayLabel: "TODAY",
        currentBadge: "Current role",
        responsibilitiesTitle: "Key responsibilities & competencies",
        copyLinkBtn: "Copy link",
        copiedBtn: "Link copied!",
        items: [
          {
            id: "allianz",
            type: "work",
            city: "madrid",
            org: "Allianz",
            role: "Extracurricular Internship — Operations Department",
            location: "Madrid, Spain",
            isCurrent: true,
            startDate: "[COMPLETAR: start date at Allianz]",
            endDate: "Present",
            periodDisplay: "[COMPLETAR: Month Year] — Present",
            durationDisplay: "[COMPLETAR: calculated duration]",
            timelineStart: 2026.5,
            timelineEnd: 2026.95,
            description: "Extracurricular internship in the Operations Department, combined with the final year of the Higher Degree in Data Science at ESIC University.",
            checks: [
              "Internal operational process optimization.",
              "Data analysis for operational support and tracking.",
              "Cross-functional teamwork and corporate communication.",
              "[COMPLETAR: 1-2 specific achievements or tasks at Allianz]"
            ],
            tags: ["Process optimization", "Data analysis", "Teamwork", "Corporate communication"]
          },
          {
            id: "neotec-silver-economy",
            type: "work",
            city: "madrid",
            org: "Silver Economy Agency S.L.",
            role: "Commercial & AI Consulting Intern (NeoTec Project)",
            location: "Madrid, Spain",
            isCurrent: false,
            startDate: "[COMPLETAR: start date at Silver Economy]",
            endDate: "[COMPLETAR: end date at Silver Economy]",
            periodDisplay: "[COMPLETAR: Month Year — Month Year]",
            durationDisplay: "[COMPLETAR: duration in months]",
            timelineStart: 2025.0,
            timelineEnd: 2026.0,
            description: "Active collaboration in the strategic development and deployment of the NeoTec technological innovation project, applying AI models to optimize commercial processes.",
            checks: [
              "Quantitative analysis of market databases to identify emerging business opportunities, performance KPIs, and industry trends.",
              "Application of Artificial Intelligence models to optimize commercial workflows within NeoTec.",
              "Design of functional reports and visual dashboards (Power BI, Tableau, Advanced Excel) to support management decisions."
            ],
            tags: ["AI Models", "Quantitative analysis", "Power BI", "Tableau", "Advanced Excel", "KPIs & Dashboards"]
          },
          {
            id: "esic-data-science",
            type: "education",
            city: "madrid",
            org: "ESIC University",
            role: "Higher Degree in Data Science",
            location: "Madrid, Spain",
            isCurrent: true,
            startDate: "[COMPLETAR: start year]",
            endDate: "Final year in progress",
            periodDisplay: "[COMPLETAR: Start year] — In progress (Final year)",
            durationDisplay: "[COMPLETAR: duration]",
            timelineStart: 2024.7,
            timelineEnd: 2026.95,
            description: "Advanced technical training focused on data science, analytical engineering, predictive modeling, and Business Intelligence.",
            checks: [
              "Data science and analytical programming in Python and RStudio.",
              "Big Data analysis and predictive modeling.",
              "Business Intelligence and strategic data visualization."
            ],
            tags: ["Data Science", "Big Data", "Predictive models", "Business Intelligence", "Python", "RStudio"]
          },
          {
            id: "esic-ade-finanzas",
            type: "education",
            city: "madrid",
            org: "ESIC University",
            role: "Bachelor in Business Administration (ADE) — Finance Major",
            location: "Madrid, Spain",
            isCurrent: false,
            startDate: "[COMPLETAR: start year]",
            endDate: "[COMPLETAR: graduation year]",
            periodDisplay: "[COMPLETAR: Start — End] (Graduated)",
            durationDisplay: "[COMPLETAR: duration]",
            timelineStart: 2020.7,
            timelineEnd: 2024.5,
            description: "University degree in Business Administration with a specialization in Finance, focused on corporate decision-making, strategy, and management control.",
            checks: [
              "Corporate financial analysis and investment evaluation.",
              "Strategic planning and business model design.",
              "Management control and profitability analysis."
            ],
            tags: ["Financial analysis", "Strategic planning", "Business models", "Management control"]
          },
          {
            id: "ichec-erasmus",
            type: "education",
            city: "bruselas",
            org: "ICHEC Business and Management School",
            role: "International Exchange Program (Erasmus)",
            location: "Brussels, Belgium",
            isCurrent: false,
            startDate: "[COMPLETAR: Erasmus start]",
            endDate: "[COMPLETAR: Erasmus end]",
            periodDisplay: "[COMPLETAR: Month Year — Month Year] (Semester)",
            durationDisplay: "1 semester",
            timelineStart: 2023.1,
            timelineEnd: 2023.5,
            description: "One-semester academic exchange in Brussels focused on international business and management in a multicultural university environment.",
            checks: [
              "International business and management coursework taught in English.",
              "Adaptability in multicultural environments and international teamwork.",
              "Full professional working proficiency in English."
            ],
            tags: ["International business", "International adaptability", "English B2"]
          },
          {
            id: "colegio-estudio",
            type: "education",
            city: "madrid",
            org: "Colegio Estudio",
            role: "High School Diploma in Social Sciences",
            location: "Madrid, Spain",
            isCurrent: false,
            startDate: "[COMPLETAR: start year]",
            endDate: "[COMPLETAR: end year]",
            periodDisplay: "[COMPLETAR: Start — End]",
            durationDisplay: "2 years",
            timelineStart: 2018.7,
            timelineEnd: 2020.5,
            description: "Pre-university studies in Social Sciences and Economics in Madrid.",
            checks: [
              "Analytical foundation in economics, applied mathematics, and social sciences."
            ],
            tags: ["Social Sciences", "Economics"]
          }
        ]
      },
      europeMap: {
        eyebrow: "INTERNATIONAL MOBILITY",
        title: "Studying and working across Europe",
        subtitle: "Academic and professional journey connecting Madrid and Brussels.",
        askAiBtn: "Ask the AI",
        cities: [
          {
            id: "madrid",
            name: "Madrid, Spain",
            badge: "Academic & career base",
            summary: "Home to my university degrees in Finance and Data Science as well as my professional experience.",
            milestones: [
              "Operations Intern — Allianz (Present)",
              "Commercial & AI Consulting Intern (NeoTec) — Silver Economy Agency S.L.",
              "Higher Degree in Data Science — ESIC University (Final year)",
              "B.A. in Business Administration (Finance) — ESIC University (Graduated)",
              "High School in Social Sciences — Colegio Estudio"
            ],
            aiPrompt: "Tell me in detail what Martín studied and which companies he worked for in Madrid."
          },
          {
            id: "bruselas",
            name: "Brussels, Belgium",
            badge: "Erasmus Exchange",
            summary: "One-semester academic exchange at ICHEC Business and Management School ([COMPLETAR: exact Erasmus dates]).",
            milestones: [
              "International Exchange Program (Erasmus) — ICHEC",
              "Focus on international business and management",
              "Multicultural immersion and professional English proficiency"
            ],
            aiPrompt: "What did Martín gain from his Erasmus exchange at ICHEC Brussels?"
          }
        ]
      },
      skills: {
        eyebrow: "COMPETENCIES",
        title: "Skills",
        subtitle: "Click any skill to highlight the experiences and projects where I applied it.",
        allLabel: "All",
        positionsSingular: "role",
        positionsPlural: "roles",
        highlightedBanner: "Showing experiences linked to:",
        clearHighlightBtn: "Clear skill filter",
        categories: [
          { id: "all", label: "All" },
          { id: "data", label: "Data Science & Coding" },
          { id: "finance", label: "Finance & Business" },
          { id: "bi", label: "BI & Visualization" },
          { id: "soft", label: "Soft skills" }
        ],
        items: [
          { id: "python", name: "Python", category: "data", level: "[COMPLETAR: Intermediate / Advanced]", expIds: ["esic-data-science", "neotec-silver-economy"] },
          { id: "rstudio", name: "RStudio", category: "data", level: "[COMPLETAR: Intermediate / Advanced]", expIds: ["esic-data-science"] },
          { id: "powerbi", name: "Power BI", category: "bi", level: "[COMPLETAR: Intermediate / Advanced]", expIds: ["neotec-silver-economy", "esic-data-science"] },
          { id: "tableau", name: "Tableau", category: "bi", level: "[COMPLETAR: Intermediate / Advanced]", expIds: ["neotec-silver-economy", "esic-data-science"] },
          { id: "excel", name: "Advanced Excel", category: "bi", level: "Expert (Microsoft 2019 Expert)", expIds: ["neotec-silver-economy", "allianz", "esic-ade-finanzas"] },
          { id: "azure", name: "Azure", category: "data", level: "Azure Fundamentals Certified", expIds: ["esic-data-science"] },
          { id: "predictive", name: "Predictive modeling", category: "data", level: "[COMPLETAR: Intermediate / Advanced]", expIds: ["esic-data-science", "neotec-silver-economy"] },
          { id: "bigdata", name: "Big Data", category: "data", level: "[COMPLETAR: Intermediate / Advanced]", expIds: ["esic-data-science"] },
          { id: "finanalysis", name: "Financial analysis", category: "finance", level: "[COMPLETAR: Advanced / Expert]", expIds: ["esic-ade-finanzas"] },
          { id: "strategy", name: "Strategic planning", category: "finance", level: "[COMPLETAR: Intermediate / Advanced]", expIds: ["esic-ade-finanzas", "neotec-silver-economy"] },
          { id: "ctrlmgmt", name: "Management control", category: "finance", level: "[COMPLETAR: Intermediate / Advanced]", expIds: ["esic-ade-finanzas"] },
          { id: "kpis", name: "KPIs & Dashboards", category: "bi", level: "[COMPLETAR: Advanced]", expIds: ["neotec-silver-economy", "allianz"] },
          { id: "comm", name: "Corporate communication", category: "soft", level: "[COMPLETAR: Advanced]", expIds: ["allianz", "neotec-silver-economy"] },
          { id: "teamwork", name: "Teamwork", category: "soft", level: "[COMPLETAR: Advanced]", expIds: ["allianz", "ichec-erasmus"] },
          { id: "adaptability", name: "International adaptability", category: "soft", level: "[COMPLETAR: Advanced]", expIds: ["ichec-erasmus"] }
        ]
      },
      projects: {
        eyebrow: "USE CASES",
        title: "Projects",
        subtitle: "Hands-on application of data analytics, Artificial Intelligence, and commercial strategy.",
        problemLabel: "Problem",
        solutionLabel: "Solution",
        resultLabel: "Outcome",
        toolsLabel: "Tools",
        linkLabel: "Open resource",
        items: [
          {
            id: "proj-neotec",
            title: "NeoTec Project — Silver Economy Agency S.L.",
            badge: "AI & Commercial Consulting",
            hasVideo: false,
            problem: "Need to streamline commercial processes and uncover emerging opportunities across complex market databases for executive decision-making.",
            solution: "Applied Artificial Intelligence models to optimize commercial workflows, performed quantitative market database analysis, and built executive dashboards.",
            result: "Direct support to executive leadership via performance KPIs and industry trend tracking. [COMPLETAR: quantitative outcome achieved in NeoTec]",
            tools: ["AI Models", "Power BI", "Tableau", "Advanced Excel", "KPIs"],
            linkUrl: "",
            linkText: ""
          },
          {
            id: "proj-destacado",
            title: "[COMPLETAR: Featured Project Title (video)]",
            badge: "Featured Project · Video",
            hasVideo: true,
            videoKey: "project",
            problem: "[COMPLETAR: Business or data problem solved in proyecto.mp4]",
            solution: "[COMPLETAR: Analysis, model, or dashboard implemented]",
            result: "[COMPLETAR: Impact or result achieved]",
            tools: ["[COMPLETAR: Python / Power BI / SQL / etc.]"],
            linkUrl: "[COMPLETAR: GitHub or demo URL if available]",
            linkText: "View repository / demo"
          }
        ]
      },
      education: {
        eyebrow: "ACADEMICS & CREDENTIALS",
        title: "Education & certifications",
        subtitle: "Solid university foundation in Finance and Data Science backed by official Microsoft certifications.",
        degreesTitle: "University degrees & exchanges",
        achievementsLabel: "Key areas & achievements",
        featuredCertBadge: "Certified",
        featuredCertLinkText: "View official Microsoft Learn syllabus",
        otherCertsTitle: "Certifications & languages",
        degrees: [
          {
            title: "Higher Degree in Data Science",
            institution: "ESIC University — Madrid",
            dates: "[COMPLETAR: Start year] — In progress (Final year)",
            description: "Technical specialization in advanced analytics, data science, and Business Intelligence.",
            achievements: [
              "Data science and large-scale data analysis",
              "Predictive modeling and Business Intelligence",
              "[COMPLETAR: notable academic achievement or project]"
            ],
            certChips: ["Python", "RStudio", "Predictive Models", "BI"]
          },
          {
            title: "Bachelor in Business Administration (ADE) — Finance Major",
            institution: "ESIC University — Madrid",
            dates: "[COMPLETAR: Start — Graduation year] (Graduated)",
            description: "Business degree focused on corporate finance, strategic planning, and management control.",
            achievements: [
              "Financial analysis and management control",
              "Strategic planning and business modeling",
              "[COMPLETAR: thesis topic or distinction if applicable]"
            ],
            certChips: ["Finance", "Strategy", "Management Control"]
          },
          {
            title: "International Exchange Program (Erasmus)",
            institution: "ICHEC Business and Management School — Brussels, Belgium",
            dates: "[COMPLETAR: Exact semester dates]",
            description: "One-semester academic stay focused on international business and management.",
            achievements: [
              "International management in a multicultural environment",
              "Professional proficiency in English"
            ],
            certChips: ["Erasmus", "International Business"]
          },
          {
            title: "High School Diploma in Social Sciences",
            institution: "Colegio Estudio — Madrid",
            dates: "[COMPLETAR: Start — End year]",
            description: "Upper secondary education in Madrid.",
            achievements: [
              "Social Sciences and Economics track"
            ],
            certChips: ["Social Sciences"]
          }
        ],
        featuredCert: {
          title: "Microsoft Certified: Excel 2019 Expert",
          issuer: "Microsoft",
          date: "[COMPLETAR: year earned]",
          description: "Validates expert-level mastery of advanced financial formulas, workbook automation, complex pivot tables, and data modeling in Microsoft Excel.",
          syllabusUrl: "https://learn.microsoft.com/en-us/credentials/certifications/mos-excel-expert-2019/",
          credentialUrl: "[COMPLETAR: verifiable credential URL if available]"
        },
        otherCerts: [
          {
            title: "Microsoft Certified: Azure Fundamentals",
            issuer: "Microsoft",
            meta: "Cloud concepts & Azure core services",
            url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/"
          },
          {
            title: "Microsoft Certified: Excel 2019 Associate",
            issuer: "Microsoft",
            meta: "Core professional spreadsheet proficiency",
            url: "https://learn.microsoft.com/en-us/credentials/certifications/mos-excel-associate-2019/"
          },
          {
            title: "Spanish — Native",
            issuer: "Language",
            meta: "Native proficiency",
            url: ""
          },
          {
            title: "English — B2",
            issuer: "Language",
            meta: "Full professional working proficiency / International Erasmus experience",
            url: ""
          }
        ]
      },
      contactSection: {
        eyebrow: "GET IN TOUCH",
        title: "Contact",
        subtitle: "Open to opportunities in corporate banking, financial analysis, strategic consulting, and data analytics.",
        copyEmailBtn: "Copy email",
        emailCopied: "Copied!",
        callBtn: "Call now",
        linkedinBtn: "Open LinkedIn",
        cvBtn: "Download CV (PDF)",
        finalCtaTitle: "Have a quick question about my background?",
        finalCtaDesc: "My virtual assistant knows my entire CV and can instantly answer questions about Allianz, NeoTec, my degrees, or technical skills.",
        finalCtaBtn: "Open AI Chat"
      },
      chat: {
        title: "Ask about my profile",
        subtitleOnline: "AI Assistant · Answers strictly from my CV",
        subtitleOffline: "Quick FAQ mode (offline fallback)",
        welcome: "Hi! I'm Martín Buerba's virtual assistant. Ask me anything about his experience at Allianz or Silver Economy (NeoTec), his Finance & Data Science degrees, or his technical skills.",
        inputPlaceholder: "Ask a question about Martín…",
        sendBtn: "Send",
        clearBtn: "Clear",
        closeLabel: "Close chat",
        floatingLabel: "Ask about my profile (press /)",
        suggestions: [
          "What did he do at Allianz?",
          "What does he know about Power BI?",
          "Why hire him?"
        ],
        offlineNotice: "The live AI service is unavailable or not configured yet. Answering with verified profile highlights:"
      },
      cmdPalette: {
        placeholder: "Type a command or jump to a section…",
        empty: "No matching commands.",
        escHint: "ESC to close",
        items: [
          { id: "go-about", label: "Go to About me", group: "Sections", action: "scroll", target: "#sobre-mi" },
          { id: "go-workflow", label: "Go to How I work", group: "Sections", action: "scroll", target: "#como-trabajo" },
          { id: "go-exp", label: "Go to Experience", group: "Sections", action: "scroll", target: "#experiencia" },
          { id: "go-map", label: "Go to Europe Map", group: "Sections", action: "scroll", target: "#europa" },
          { id: "go-skills", label: "Go to Skills", group: "Sections", action: "scroll", target: "#habilidades" },
          { id: "go-projects", label: "Go to Projects", group: "Sections", action: "scroll", target: "#proyectos" },
          { id: "go-edu", label: "Go to Education", group: "Sections", action: "scroll", target: "#educacion" },
          { id: "go-contact", label: "Go to Contact", group: "Sections", action: "scroll", target: "#contacto" },
          { id: "act-chat", label: "Open AI Chat (Ask about my profile)", group: "Actions", action: "openChat" },
          { id: "act-copy-email", label: "Copy email (martin23.buerba@gmail.com)", group: "Actions", action: "copyEmail" },
          { id: "act-cv", label: "Download CV PDF", group: "Actions", action: "downloadCv" },
          { id: "act-lang", label: "Switch language (ES / EN)", group: "Actions", action: "toggleLang" }
        ]
      },
      footer: {
        copyright: "© 2026 Martín Buerba Murias · Madrid, Spain",
        backToTop: "Back to top"
      }
    }
  },

  // JSON completo del CV para inyectar en el System Instruction del Chat IA y el modo offline FAQ
  cvJsonForAi: {
    datos_basicos: {
      nombre: "Martín Buerba Murias",
      titular_profesional: "Graduado en ADE (especialización en Finanzas) y estudiante de último año de Data Science | Prácticas en Operaciones en Allianz",
      ciudad: "Madrid, España",
      contacto: {
        telefono: "629585469",
        email: "martin23.buerba@gmail.com",
        linkedin: "https://www.linkedin.com/in/martin-buerba-murias-a8294b318"
      },
      resumen_perfil: "Perfil analítico e internacional altamente orientado hacia los sectores de banca corporativa, análisis financiero y consultoría estratégica. Apasionado por la resolución de problemas de negocio complejos, la planificación estratégica y la optimización de procesos mediante el análisis de datos masivos y modelos predictivos."
    },
    formacion_academica: [
      {
        titulo: "Grado Superior en Data Science",
        centro: "ESIC University",
        estado: "Último año en curso",
        areas_relevantes: ["Ciencia de datos", "Análisis de datos masivos", "Modelos predictivos", "Business Intelligence"]
      },
      {
        titulo: "Grado en Administración y Dirección de Empresas (ADE) - Especialización en Finanzas",
        centro: "ESIC University",
        estado: "Graduado",
        areas_relevantes: ["Análisis financiero", "Planificación estratégica", "Modelos de negocio", "Control de gestión"]
      },
      {
        titulo: "Programa de Intercambio Internacional (Erasmus)",
        centro: "ICHEC Business and Management School",
        ubicacion: "Bruselas, Bélgica",
        descripcion: "Estancia académica cuatrimestral enfocada en negocios y gestión internacional."
      },
      {
        titulo: "Bachillerato en Ciencias Sociales",
        centro: "Colegio Estudio",
        ubicacion: "Madrid, España"
      }
    ],
    experiencia_y_proyectos: [
      {
        rol: "Prácticas Extracurriculares - Departamento de Operaciones",
        empresa: "Allianz",
        estado: "Actual",
        descripcion: "Prácticas extracurriculares en el Departamento de Operaciones, compaginadas con el último año del Grado Superior en Data Science.",
        tecnologias_y_competencias: ["Optimización de procesos", "Análisis de datos", "Trabajo en equipo", "Comunicación corporativa"]
      },
      {
        rol: "Prácticas en Consultoría Comercial e Inteligencia Artificial (Proyecto NeoTec)",
        empresa: "Silver Economy Agency S.L.",
        ubicacion: "Madrid, España",
        descripcion: "Colaboración activa en el desarrollo estratégico y despliegue del proyecto de innovación tecnológica NeoTec, aplicando modelos de Inteligencia Artificial para la optimización de procesos comerciales. Análisis cuantitativo de bases de datos de mercado para identificar oportunidades de negocio emergentes, KPIs de rendimiento y tendencias sectoriales. Diseño de informes funcionales y cuadros de mando visuales para dar soporte directo a las decisiones estratégicas de la dirección.",
        tecnologias_y_competencias: ["Modelos de Inteligencia Artificial", "Análisis cuantitativo de bases de datos", "Business Intelligence (Power BI, Tableau, Excel Avanzado)", "Diseño de KPIs y cuadros de mando"]
      }
    ],
    habilidades_tecnicas: {
      lenguajes_y_desarrollo: ["Python", "RStudio", "JavaScript", "WordPress"],
      business_intelligence_y_datos: ["Power BI", "Tableau", "Excel Avanzado"],
      cloud_y_plataformas: ["Microsoft Azure (Azure Fundamentals)"],
      finanzas_y_negocio: ["Análisis financiero", "Planificación estratégica", "Modelos de negocio", "Control de gestión", "Soluciones eficientes"]
    },
    habilidades_blandas: [
      "Pensamiento estratégico",
      "Comunicación corporativa",
      "Gestión óptima del tiempo",
      "Trabajo en equipo",
      "Adaptabilidad en entornos internacionales"
    ],
    idiomas: [
      { idioma: "Español", nivel: "Nativo" },
      { idioma: "Inglés", nivel: "B2 (Competencia profesional completa / Experiencia académica internacional)" }
    ],
    certificaciones: [
      "Microsoft Certified: Excel 2019 Expert",
      "Microsoft Certified: Excel 2019 Associate",
      "Microsoft Certified: Azure Fundamentals"
    ]
  }
};
