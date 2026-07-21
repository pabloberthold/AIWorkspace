// ============================================================
// AI WORKSPACE - ARCHITECTURE DATA
// Phase 1, 4, 11, 12: Architecture, Workspace, Standards, Review
// ============================================================

export const architectureData = {
  title: "AI Workspace Platform",
  version: "v1.0.0",
  description: "Plataforma profesional de agentes IA para el desarrollo de sitios web modernos con Astro, orientada a GitHub Pages.",

  principles: [
    { id: "clean-arch", name: "Clean Architecture", icon: "layers", desc: "Separación de responsabilidades, dependencias hacia adentro, independencia de frameworks." },
    { id: "solid", name: "SOLID", icon: "diamond", desc: "Principios de diseño orientado a objetos aplicados a componentes y módulos." },
    { id: "dry", name: "DRY", icon: "copy-check", desc: "No repetir conocimiento. Abstraer patrones comunes en utilidades reutilizables." },
    { id: "kiss", name: "KISS", icon: "minimize-2", desc: "La solución más simple que funcione. Sin over-engineering." },
    { id: "yagni", name: "YAGNI", icon: "eye-off", desc: "No agregar funcionalidad hasta que sea necesaria." },
    { id: "component-first", name: "Component First", icon: "box", desc: "Todo es un componente. Composición sobre herencia." },
    { id: "a11y", name: "Accessibility First", icon: "accessibility", desc: "WCAG 2.1 AA como mínimo. Semantic HTML obligatorio." },
    { id: "mobile-first", name: "Mobile First", icon: "smartphone", desc: "Diseñar para móvil primero, escalar a desktop progresivamente." },
    { id: "performance", name: "Performance First", icon: "zap", desc: "Lighthouse 90+ obligatorio. Core Web Vitals en verde." },
    { id: "seo", name: "SEO First", icon: "search", desc: "Meta tags, Open Graph, JSON-LD, sitemap, robots.txt." },
    { id: "docs-first", name: "Documentation First", icon: "book-open", desc: "Sin documentación no existe. Cada decisión se documenta." },
    { id: "automation", name: "Automation First", icon: "bot", desc: "Automatizar todo lo repetible. CI/CD, linters, formatters." },
    { id: "maintainability", name: "Maintainability First", icon: "wrench", desc: "Código que dure años. Refactor continuo, deuda técnica cero." },
  ],

  workspaceStructure: {
    root: "AI-Workspace/",
    description: "Estructura del workspace diseñada para ser portátil entre herramientas (OpenCode, Codex CLI, Claude Code, Cursor).",
    dirs: [
      { name: "AGENTS.md", type: "file", desc: "Manifiesto principal de agentes. Define roles, responsabilidades y reglas de comportamiento.", critical: true },
      { name: "agents/", type: "dir", desc: "Definiciones individuales de cada agente con su contexto, responsabilidades y herramientas.", critical: true },
      { name: "rules/", type: "dir", desc: "Reglas de comportamiento, restricciones y guías de calidad transversales.", critical: true },
      { name: "standards/", type: "dir", desc: "Estándares técnicos: estructura de carpetas, naming, CSS, TypeScript, commits, branches.", critical: true },
      { name: "workflows/", type: "dir", desc: "Workflows completos con pasos, checklists y criterios de aceptación.", critical: true },
      { name: "templates/", type: "dir", desc: "Templates reutilizables: componentes, páginas, layouts, partials.", critical: true },
      { name: "prompts/", type: "dir", desc: "Prompts optimizados para cada agente y situación.", critical: true },
      { name: "snippets/", type: "dir", desc: "Snippets de código reutilizables entre proyectos.", critical: false },
      { name: "design-system/", type: "dir", desc: "Sistema de diseño: tokens, componentes visuales, paleta, tipografía, espaciados.", critical: true },
      { name: "examples/", type: "dir", desc: "Ejemplos de referencia de implementaciones correctas.", critical: false },
      { name: "docs/", type: "dir", desc: "Documentación de la plataforma: ADRs, guías de contribución, roadmap.", critical: true },
      { name: "CHANGELOG.md", type: "file", desc: "Historial de cambios del AI Workspace (versionado semántico).", critical: true },
      { name: "README.md", type: "file", desc: "Documentación general de la plataforma.", critical: true },
      { name: "ROADMAP.md", type: "file", desc: "Plan de evolución futura de la plataforma.", critical: false },
      { name: "CONTRIBUTING.md", type: "file", desc: "Guía para contribuir al AI Workspace.", critical: false },
      { name: "LICENSE", type: "file", desc: "Licencia del workspace (MIT recomendada).", critical: false },
    ],
  },

  versioning: {
    strategy: "SemVer",
    format: "MAJOR.MINOR.PATCH",
    rules: [
      "MAJOR: Cambios incompatibles (nuevos agentes que cambian la arquitectura)",
      "MINOR: Nuevas funcionalidades compatibles (nuevos templates, reglas adicionales)",
      "PATCH: Correcciones y mejoras menores (actualización de prompts, fix de checklists)",
    ],
    changelogFormat: "Keep a Changelog (https://keepachangelog.com/)",
  },

  documentationStrategy: {
    docs: [
      { doc: "README.md", owner: "Documentation Agent", content: "Visión general, instalación, quick start, enlaces a documentación detallada." },
      { doc: "AGENTS.md", owner: "Orchestrator", content: "Manifiesto de agentes: roles, responsabilidades, reglas de interacción." },
      { doc: "CHANGELOG.md", owner: "Release Manager", content: "Historial de cambios versionado con fechas y descripciones." },
      { doc: "ROADMAP.md", owner: "Architect", content: "Plan estratégico de evolución de la plataforma." },
      { doc: "ADR (Architecture Decision Records)", owner: "Architect", content: "Registro de decisiones arquitectónicas con contexto, consecuencias y alternativas." },
      { doc: "Component Catalog", owner: "Design System Manager", content: "Catálogo de componentes disponibles, props, ejemplos de uso." },
      { doc: "Design Decisions", owner: "UI Designer + Architect", content: "Decisiones de diseño visual, sistema de tokens, rationale." },
    ],
  },

  collaborationModel: {
    description: "Modelo de colaboración centralizado en el Orchestrator.",
    flow: [
      { step: 1, actor: "Usuario", action: "Envía solicitud al Orchestrator" },
      { step: 2, actor: "Orchestrator", action: "Interpreta la solicitud y divide en tareas" },
      { step: 3, actor: "Orchestrator", action: "Asigna tareas a agentes especializados" },
      { step: 4, actor: "Agentes", action: "Ejecutan tareas según sus responsabilidades" },
      { step: 5, actor: "QA Agent", action: "Valida entregables contra checklists" },
      { step: 6, actor: "Reviewer", action: "Revisa código y arquitectura" },
      { step: 7, actor: "Orchestrator", action: "Consolida resultados y valida consistencia" },
      { step: 8, actor: "Documentation Agent", action: "Documenta cambios realizados" },
      { step: 9, actor: "Release Manager", action: "Prepara y ejecuta release si corresponde" },
    ],
    approvalTriggers: [
      "Cambios significativos en la arquitectura",
      "Cambios en la experiencia del usuario",
      "Decisiones irreversibles",
      "Múltiples alternativas equivalentes",
    ],
  },

  scalabilityMechanism: {
    description: "Mecanismos para escalar la plataforma durante años sin perder consistencia.",
    mechanisms: [
      {
        name: "Agent Registry Pattern",
        desc: "Cada agente se registra con un contrato claro (input/output/responsabilidades). Nuevos agentes se agregan sin modificar existentes.",
      },
      {
        name: "Versioned Templates",
        desc: "Templates versionados con compatibilidad hacia atrás. Los proyectos pueden usar la versión que necesiten.",
      },
      {
        name: "Rule Composition",
        desc: "Las reglas se componen. Reglas base + reglas específicas de proyecto = reglas efectivas.",
      },
      {
        name: "Plugin Architecture",
        desc: "Agentes especializados actúan como plugins. El Orchestrator los descubre y orquesta dinámicamente.",
      },
      {
        name: "Configuration Layers",
        desc: "Capas de configuración: Global (AI Workspace) → Proyecto → Contexto. La más específica wins.",
      },
      {
        name: "Deprecation Strategy",
        desc: "Agentes, reglas y templates se deprecan con aviso. Período de transición antes de eliminación.",
      },
    ],
  },
};

export const standardsData = {
  folderStructure: {
    description: "Estructura estándar de un proyecto Astro generado por el AI Workspace.",
    structure: `project/
├── .github/
│   └── workflows/
│       ├── deploy.yml          # GitHub Pages deployment
│       └── ci.yml              # Lint, type check, build
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/
├── src/
│   ├── assets/                 # Imágenes, fuentes, etc.
│   ├── components/
│   │   ├── ui/                 # Componentes base del design system
│   │   ├── layout/             # Header, Footer, Sidebar
│   │   ├── sections/           # Hero, Features, Pricing, FAQ
│   │   └── shared/             # Componentes compartidos
│   ├── content/
│   │   ├── blog/               # Artículos en Markdown/MDX
│   │   ├── docs/               # Documentación
│   │   └── config.ts           # Definición de collections
│   ├── layouts/
│   │   ├── BaseLayout.astro    # Layout principal
│   │   └── PostLayout.astro    # Layout para posts
│   ├── pages/
│   │   ├── index.astro         # Home
│   │   ├── about.astro
│   │   ├── blog/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   └── 404.astro
│   ├── styles/
│   │   ├── tokens.css          # Design tokens
│   │   ├── global.css          # Estilos globales
│   │   └── utilities.css       # Utilidades CSS
│   ├── utils/                  # Funciones utilitarias
│   └── env.d.ts                # Type declarations
├── astro.config.mjs
├── tsconfig.json
├── package.json
└── README.md`,
  },

  naming: {
    components: "PascalCase: `HeroSection.astro`, `ButtonPrimary.astro`",
    files: "kebab-case para páginas: `about-us.astro`, `contact-form.astro`",
    variables: "camelCase: `const primaryColor`, `let isLoading`",
    constants: "UPPER_SNAKE_CASE: `const MAX_ITEMS = 10`",
    css: "kebab-case: `.hero-section`, `.btn-primary`",
    folders: "kebab-case: `components/ui/`, `pages/blog/`",
    types: "PascalCase con T: `interface UserProps`, `type CardVariant`",
  },

  componentRules: [
    "Cada componente en su propio archivo",
    "Máximo 150 líneas por componente (si excede, refactorizar)",
    "Props con TypeScript interfaces estrictas",
    "Default exports SOLO para layouts y páginas",
    "Named exports para componentes utilitarios",
    "Componentes puros por defecto, evitar estado interno",
  ],

  cssRules: [
    "CSS personalizado sobre frameworks pesados",
    "Design tokens para valores repetidos (colores, espaciados, tipografía)",
    "Mobile first con min-width media queries",
    "BEM-like naming o utilidades semánticas",
    "Evitar !important",
    "Preferir CSS custom properties para theming",
  ],

  typescriptRules: [
    "strict: true en tsconfig",
    "No usar `any`. Preferir `unknown` si es necesario",
    "Interfaces para objetos, types para unions",
    "Generics cuando hay reutilización tipada",
    "Zod para validación de runtime",
  ],

  commitConvention: {
    format: "type(scope): description",
    types: [
      { type: "feat", desc: "Nueva funcionalidad" },
      { type: "fix", desc: "Corrección de bug" },
      { type: "docs", desc: "Documentación" },
      { type: "style", desc: "Estilos (formato, espacios)" },
      { type: "refactor", desc: "Refactorización sin cambio funcional" },
      { type: "perf", desc: "Mejora de rendimiento" },
      { type: "test", desc: "Tests" },
      { type: "chore", desc: "Tareas de mantenimiento" },
      { type: "ci", desc: "CI/CD" },
    ],
    scope: "Ámbito del cambio: agent, rule, workflow, template, etc.",
    breakingChanges: "Agregar `!` después del type para breaking changes: `feat(agents)!: add new orchestrator`",
  },

  branchStrategy: {
    main: "Rama principal, siempre desplegable",
    develop: "Rama de integración (opcional para proyectos pequeños)",
    feature: "feature/<agent>/<description>",
    fix: "fix/<description>",
    release: "release/v<version>",
    hotfix: "hotfix/<description>",
  },
};

export const reviewCriteria = {
  architecture: [
    "¿Sigue Clean Architecture?",
    "¿Las dependencias van hacia adentro?",
    "¿Hay separación clara de responsabilidades?",
    "¿Se pueden agregar nuevos agentes sin modificar existentes?",
    "¿El acoplamiento es mínimo?",
  ],
  code: [
    "¿TypeScript strict sin errores?",
    "¿Componentes < 150 líneas?",
    "¿No hay `any` sin justificación?",
    "¿CSS sigue design tokens?",
    "¿Mobile first?",
    "¿Accesibilidad WCAG 2.1 AA?",
  ],
  performance: [
    "¿Lighthouse score 90+ en todos los ejes?",
    "¿Imágenes optimizadas (WebP/AVIF)?",
    "¿CSS/JS minimizado?",
    "¿Font display: swap?",
    "¿Core Web Vitals en verde?",
  ],
  seo: [
    "¿Meta tags completos (title, description, og)?",
    "¿JSON-LD structured data?",
    "¿Sitemap.xml generado?",
    "¿Robots.txt configurado?",
    "¿Canonical URLs?",
    "¿Semantic HTML?",
  ],
  accessibility: [
    "¿Todos los elementos interactivos tienen aria-labels?",
    "¿Contraste mínimo 4.5:1?",
    "¿Navegación por teclado funcional?",
    "¿Alt text en imágenes?",
    "¿Focus states visibles?",
    "¿Skip to content link?",
  ],
};
