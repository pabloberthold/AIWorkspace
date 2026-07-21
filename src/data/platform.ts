// ============================================================
// AI WORKSPACE - WORKFLOWS, TEMPLATES, CHECKLISTS, DESIGN SYSTEM
// Phase 8, 9, 10, 11
// ============================================================

export type WorkflowStep = {
  step: number;
  agent: string;
  action: string;
  deliverable?: string;
  checklist?: string[];
};

export const workflows = {
  newProject: {
    id: "new-project",
    name: "Nuevo Proyecto",
    description: "Workflow completo para inicializar un nuevo proyecto Astro desde cero.",
    icon: "folder-plus",
    steps: [
      { step: 1, agent: "Orchestrator", action: "Recopilar requerimientos del proyecto", deliverable: "Project Brief" },
      { step: 2, agent: "Architect", action: "Definir arquitectura y estructura del proyecto", deliverable: "Architecture Plan + ADR-001" },
      { step: 3, agent: "Research Agent", action: "Investigar integraciones Astro recomendadas", deliverable: "Integration Research" },
      { step: 4, agent: "Astro Specialist", action: "Inicializar proyecto y configurar astro.config.mjs", deliverable: "Base Project" },
      { step: 5, agent: "GitHub Pages Agent", action: "Configurar GitHub Actions para deploy", deliverable: "deploy.yml + ci.yml" },
      { step: 6, agent: "Design System Manager", action: "Aplicar design tokens base al proyecto", deliverable: "tokens.css + theme config" },
      { step: 7, agent: "UI Designer", action: "Definir paleta de colores y tipografía del proyecto", deliverable: "Visual Specs" },
      { step: 8, agent: "Frontend Engineer", action: "Crear layouts base (BaseLayout, PostLayout)", deliverable: "Layout Components" },
      { step: 9, agent: "SEO Agent", action: "Configurar meta tags base, robots.txt, sitemap", deliverable: "SEO Base Config" },
      { step: 10, agent: "Accessibility Agent", action: "Auditar layouts base para WCAG 2.1 AA", deliverable: "A11y Base Audit" },
      { step: 11, agent: "Performance Agent", action: "Configurar optimizaciones iniciales", deliverable: "Perf Config" },
      { step: 12, agent: "Git Manager", action: "Crear estructura de ramas y commits iniciales", deliverable: "Git Setup" },
      { step: 13, agent: "QA Agent", action: "Ejecutar checklist completo de nuevo proyecto", deliverable: "Project QA Report" },
      { step: 14, agent: "Reviewer", action: "Revisar configuración inicial completa", deliverable: "Initial Review" },
      { step: 15, agent: "Documentation Agent", action: "Crear README y documentación del proyecto", deliverable: "README.md" },
      { step: 16, agent: "Orchestrator", action: "Validar entregable final y consolidar", deliverable: "Project Ready" },
    ],
  },

  newComponent: {
    id: "new-component",
    name: "Nuevo Componente",
    description: "Workflow para crear un nuevo componente reutilizable.",
    icon: "box",
    steps: [
      { step: 1, agent: "Orchestrator", action: "Definir requerimientos del componente", deliverable: "Component Spec" },
      { step: 2, agent: "Design System Manager", action: "Verificar si ya existe componente similar", deliverable: "Reuse Analysis" },
      { step: 3, agent: "UI Designer", action: "Diseñar variantes y estados visuales", deliverable: "Component Design" },
      { step: 4, agent: "Frontend Engineer", action: "Implementar componente con TypeScript estricto", deliverable: "Component Code" },
      { step: 5, agent: "Accessibility Agent", action: "Validar accesibilidad del componente", deliverable: "A11y Check" },
      { step: 6, agent: "Performance Agent", action: "Verificar impacto en bundle", deliverable: "Bundle Impact" },
      { step: 7, agent: "QA Agent", action: "Ejecutar checklist de componente", deliverable: "Component QA" },
      { step: 8, agent: "Reviewer", action: "Code review del componente", deliverable: "Review Approval" },
      { step: 9, agent: "Documentation Agent", action: "Documentar en component catalog", deliverable: "Component Docs" },
      { step: 10, agent: "Git Manager", action: "Commit con conventional commit", deliverable: "Commit" },
    ],
  },

  newPage: {
    id: "new-page",
    name: "Nueva Página",
    description: "Workflow para crear una nueva página en el sitio.",
    icon: "file-plus",
    steps: [
      { step: 1, agent: "Orchestrator", action: "Definir estructura y contenido de la página", deliverable: "Page Spec" },
      { step: 2, agent: "UI Designer", action: "Diseñar layout y composición de la página", deliverable: "Page Design" },
      { step: 3, agent: "Frontend Engineer", action: "Implementar página usando componentes existentes", deliverable: "Page Code" },
      { step: 4, agent: "SEO Agent", action: "Configurar meta tags y structured data", deliverable: "Page SEO" },
      { step: 5, agent: "Accessibility Agent", action: "Auditar accesibilidad de la página", deliverable: "Page A11y" },
      { step: 6, agent: "Performance Agent", action: "Optimizar carga de la página", deliverable: "Page Perf" },
      { step: 7, agent: "QA Agent", action: "Validar funcionalidad y responsive", deliverable: "Page QA" },
      { step: 8, agent: "Reviewer", action: "Code review de la página", deliverable: "Review" },
      { step: 9, agent: "Documentation Agent", action: "Actualizar sitemap docs", deliverable: "Docs Update" },
      { step: 10, agent: "Git Manager", action: "Commit y branch management", deliverable: "Git Actions" },
    ],
  },

  deploy: {
    id: "deploy",
    name: "Deploy a GitHub Pages",
    description: "Workflow para desplegar el proyecto a GitHub Pages.",
    icon: "rocket",
    steps: [
      { step: 1, agent: "QA Agent", action: "Ejecutar checklist pre-deploy", deliverable: "Pre-deploy QA" },
      { step: 2, agent: "Performance Agent", action: "Verificar Lighthouse scores", deliverable: "Lighthouse Report" },
      { step: 3, agent: "SEO Agent", action: "Verificar configuración SEO", deliverable: "SEO Check" },
      { step: 4, agent: "Accessibility Agent", action: "Verificar accesibilidad final", deliverable: "Final A11y" },
      { step: 5, agent: "GitHub Pages Agent", action: "Ejecutar build y deploy", deliverable: "Deploy" },
      { step: 6, agent: "GitHub Pages Agent", action: "Verificar deploy exitoso en producción", deliverable: "Deploy Confirmation" },
      { step: 7, agent: "Git Manager", action: "Crear tag de release", deliverable: "Git Tag" },
      { step: 8, agent: "Release Manager", action: "Actualizar CHANGELOG", deliverable: "CHANGELOG Update" },
      { step: 9, agent: "Documentation Agent", action: "Actualizar docs de deploy", deliverable: "Deploy Docs" },
    ],
  },

  refactor: {
    id: "refactor",
    name: "Refactorización",
    description: "Workflow para refactorizar código existente manteniendo funcionalidad.",
    icon: "refresh-cw",
    steps: [
      { step: 1, agent: "Orchestrator", action: "Definir scope y objetivo del refactor", deliverable: "Refactor Plan" },
      { step: 2, agent: "Reviewer", action: "Analizar código actual y detectar code smells", deliverable: "Code Analysis" },
      { step: 3, agent: "Architect", action: "Proponer nueva estructura si aplica", deliverable: "New Architecture" },
      { step: 4, agent: "Frontend Engineer", action: "Ejecutar refactorización", deliverable: "Refactored Code" },
      { step: 5, agent: "QA Agent", action: "Verificar que no hay regressions", deliverable: "Regression Test" },
      { step: 6, agent: "Performance Agent", action: "Comparar métricas antes/después", deliverable: "Perf Comparison" },
      { step: 7, agent: "Reviewer", action: "Code review del refactor", deliverable: "Review" },
      { step: 8, agent: "Git Manager", action: "Commit del refactor", deliverable: "Commit" },
    ],
  },

  codeReview: {
    id: "code-review",
    name: "Code Review",
    description: "Workflow de revisión de código riguroso.",
    icon: "search-code",
    steps: [
      { step: 1, agent: "Git Manager", action: "Preparar diff del cambio", deliverable: "Diff Report" },
      { step: 2, agent: "Reviewer", action: "Revisar arquitectura y patrones", deliverable: "Architecture Review" },
      { step: 3, agent: "Reviewer", action: "Revisar TypeScript strict compliance", deliverable: "Type Check" },
      { step: 4, agent: "Reviewer", action: "Revisar CSS y design system compliance", deliverable: "Style Review" },
      { step: 5, agent: "Accessibility Agent", action: "Revisar accesibilidad", deliverable: "A11y Review" },
      { step: 6, agent: "Performance Agent", action: "Revisar impacto en performance", deliverable: "Perf Review" },
      { step: 7, agent: "Reviewer", action: "Consolidar review y aprobar/rechazar", deliverable: "Final Review" },
    ],
  },
};

export const checklists = {
  newProject: [
    "□ Estructura de carpetas según estándar",
    "□ astro.config.mjs configurado correctamente",
    "□ tsconfig.json con strict: true",
    "□ Design tokens aplicados (tokens.css)",
    "□ BaseLayout.astro creado",
    "□ 404.astro creado",
    "□ GitHub Actions workflows configurados",
    "□ robots.txt configurado",
    "□ Meta tags base en el layout",
    "□ README.md creado",
    "□ .gitignore configurado",
    "□ package.json con scripts correctos",
    "□ favicon.svg presente",
  ],
  newComponent: [
    "□ Componente en archivo propio",
    "□ < 150 líneas de código",
    "□ Props con TypeScript interface",
    "□ Semantic HTML",
    "□ Mobile first",
    "□ Usa design tokens",
    "□ aria-labels donde corresponde",
    "□ Focus states definidos",
    "□ Variantes documentadas",
    "□ Responsive testado",
    "□ No hay `any` en tipos",
    "□ Default export solo si es layout/página",
  ],
  deploy: [
    "□ Lighthouse 90+ en todos los ejes",
    "□ Build exitoso sin warnings",
    "□ Links verificados (no rotos)",
    "□ Imágenes optimizadas",
    "□ Meta tags completos",
    "□ Sitemap actualizado",
    "□ Responsive testado en 3 breakpoints",
    "□ Formularios funcionando",
    "□ 404 page funcionando",
    "□ Console sin errores",
    "□ Cross-browser verificado",
    "□ Deploy a GitHub Pages exitoso",
  ],
  accessibility: [
    "□ WCAG 2.1 AA compliance",
    "□ Semantic HTML correcto",
    "□ Navegación por teclado funcional",
    "□ Contraste 4.5:1 mínimo",
    "□ Alt text en todas las imágenes",
    "□ Focus states visibles",
    "□ Skip-to-content link",
    "□ aria-labels correctos",
    "□ No hay contenido solo en color",
    "□ Formularios con labels asociados",
    "□ Screen reader test",
  ],
  seo: [
    "□ Title tag único por página",
    "□ Meta description única por página",
    "□ Canonical URL configurada",
    "□ Open Graph tags completos",
    "□ Twitter Card tags",
    "□ JSON-LD structured data",
    "□ Heading hierarchy correcta (un solo H1)",
    "□ URLs semánticas",
    "□ Sitemap.xml generado",
    "□ robots.txt configurado",
    "□ Internal linking verificado",
  ],
  performance: [
    "□ Lighthouse Performance 90+",
    "□ LCP < 2.5s",
    "□ CLS < 0.1",
    "□ INP < 200ms",
    "□ Imágenes en WebP/AVIF",
    "□ Lazy loading en imágenes below-fold",
    "□ CSS minificado",
    "□ Font display: swap",
    "□ No hay recursos bloqueantes",
    "□ Bundle size dentro de límites",
    "□ Caching headers configurados",
  ],
};

export const designSystemData = {
  tokens: {
    colors: {
      primary: {
        "50": "#eff6ff",
        "100": "#dbeafe",
        "200": "#bfdbfe",
        "300": "#93c5fd",
        "400": "#60a5fa",
        "500": "#3b82f6",
        "600": "#2563eb",
        "700": "#1d4ed8",
        "800": "#1e40af",
        "900": "#1e3a8a",
      },
      neutral: {
        "50": "#fafafa",
        "100": "#f4f4f5",
        "200": "#e4e4e7",
        "300": "#d4d4d8",
        "400": "#a1a1aa",
        "500": "#71717a",
        "600": "#52525b",
        "700": "#3f3f46",
        "800": "#27272a",
        "900": "#18181b",
        "950": "#09090b",
      },
      semantic: {
        success: "#22c55e",
        warning: "#f59e0b",
        error: "#ef4444",
        info: "#3b82f6",
      },
    },
    spacing: {
      xs: "0.25rem",
      sm: "0.5rem",
      md: "1rem",
      lg: "1.5rem",
      xl: "2rem",
      "2xl": "3rem",
      "3xl": "4rem",
    },
    typography: {
      scale: {
        xs: "0.75rem",
        sm: "0.875rem",
        base: "1rem",
        lg: "1.125rem",
        xl: "1.25rem",
        "2xl": "1.5rem",
        "3xl": "1.875rem",
        "4xl": "2.25rem",
        "5xl": "3rem",
      },
      families: {
        sans: "system-ui, -apple-system, sans-serif",
        mono: "JetBrains Mono, Fira Code, monospace",
      },
    },
    borderRadius: {
      sm: "0.25rem",
      md: "0.375rem",
      lg: "0.5rem",
      xl: "0.75rem",
      full: "9999px",
    },
    shadows: {
      sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
      md: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
      lg: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
      xl: "0 20px 25px -5px rgb(0 0 0 / 0.1)",
    },
  },

  components: [
    {
      name: "Button",
      variants: ["primary", "secondary", "outline", "ghost", "danger"],
      sizes: ["sm", "md", "lg"],
      states: ["default", "hover", "focus", "active", "disabled", "loading"],
      file: "components/ui/Button.astro",
    },
    {
      name: "Card",
      variants: ["default", "elevated", "outlined", "interactive"],
      file: "components/ui/Card.astro",
    },
    {
      name: "Navbar",
      variants: ["default", "transparent", "sticky"],
      file: "components/layout/Navbar.astro",
    },
    {
      name: "Footer",
      variants: ["default", "minimal", "multi-column"],
      file: "components/layout/Footer.astro",
    },
    {
      name: "Hero",
      variants: ["centered", "split", "with-image", "minimal"],
      file: "components/sections/Hero.astro",
    },
    {
      name: "Pricing",
      variants: ["cards", "table", "comparison"],
      file: "components/sections/Pricing.astro",
    },
    {
      name: "FAQ",
      variants: ["accordion", "grid", "list"],
      file: "components/sections/FAQ.astro",
    },
    {
      name: "CTA",
      variants: ["banner", "inline", "modal"],
      file: "components/sections/CTA.astro",
    },
    {
      name: "Timeline",
      variants: ["vertical", "horizontal"],
      file: "components/sections/Timeline.astro",
    },
    {
      name: "Form",
      variants: ["default", "stepped", "modal"],
      file: "components/ui/Form.astro",
    },
    {
      name: "Table",
      variants: ["default", "striped", "compact"],
      file: "components/ui/Table.astro",
    },
    {
      name: "Alert",
      variants: ["info", "success", "warning", "error"],
      file: "components/ui/Alert.astro",
    },
  ],
};

export const templates = {
  component: `---
interface Props {
  variant?: 'primary' | 'secondary';
  className?: string;
}

const { variant = 'primary', className = '' } = Astro.props;
---

<div class:list={['component-base', variant, className]}>
  <slot />
</div>

<style>
  .component-base {
    /* styles */
  }
</style>`,

  page: `---
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout
  title="Page Title"
  description="Page description for SEO"
>
  <main>
    <h1>Page Title</h1>
    <!-- Content -->
  </main>
</BaseLayout>`,

  layout: `---
interface Props {
  title: string;
  description: string;
  image?: string;
}

const { title, description, image } = Astro.props;
---

<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{title}</title>
    <meta name="description" content={description} />
    <slot name="head" />
  </head>
  <body>
    <a href="#main-content" class="skip-link">Saltar al contenido</a>
    <slot name="header" />
    <main id="main-content">
      <slot />
    </main>
    <slot name="footer" />
  </body>
</html>`,
};

export const adrTemplate = {
  title: "ADR-{number}: {title}",
  sections: [
    { id: "status", name: "Status", content: "Proposed | Accepted | Deprecated | Superseded" },
    { id: "context", name: "Context", content: "¿Cuál es el problema o la situación que motiva esta decisión?" },
    { id: "decision", name: "Decision", content: "¿Qué decisión se tomó?" },
    { id: "consequences", name: "Consequences", content: "¿Qué resulta de esta decisión? (positivo y negativo)" },
    { id: "alternatives", name: "Alternatives Considered", content: "¿Qué otras opciones se evaluaron y por qué se descartaron?" },
  ],
};
