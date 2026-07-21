import { useState } from "react";
import { cn } from "@/utils/cn";
import {
  Layers,
  Users,
  GitBranch,
  Palette,
  BookOpen,
  Settings,
  ChevronRight,
  ChevronDown,
  Box,
  ShieldCheck,
  Brain,
  Menu,
  X,
} from "lucide-react";

const navigationGroups = [
  {
    id: "architecture",
    label: "Arquitectura",
    icon: <Layers className="w-4 h-4" />,
    sections: [
      { id: "overview", label: "Visión General" },
      { id: "principles", label: "Principios" },
      { id: "workspace", label: "Estructura del Workspace" },
      { id: "scalability", label: "Escalabilidad" },
    ],
  },
  {
    id: "agents",
    label: "Agentes",
    icon: <Users className="w-4 h-4" />,
    sections: [
      { id: "agent-map", label: "Mapa de Agentes" },
      { id: "interactions", label: "Interacciones" },
      { id: "rules", label: "Reglas" },
    ],
  },
  {
    id: "workflows",
    label: "Workflows",
    icon: <GitBranch className="w-4 h-4" />,
    sections: [
      { id: "all-workflows", label: "Todos los Workflows" },
      { id: "new-project", label: "Nuevo Proyecto" },
      { id: "new-component", label: "Nuevo Componente" },
      { id: "new-page", label: "Nueva Página" },
      { id: "deploy", label: "Deploy" },
      { id: "refactor", label: "Refactor" },
      { id: "code-review", label: "Code Review" },
    ],
  },
  {
    id: "design-system",
    label: "Design System",
    icon: <Palette className="w-4 h-4" />,
    sections: [
      { id: "tokens", label: "Tokens" },
      { id: "components-catalog", label: "Catálogo de Componentes" },
    ],
  },
  {
    id: "standards",
    label: "Estándares",
    icon: <Settings className="w-4 h-4" />,
    sections: [
      { id: "folder-structure", label: "Estructura de Carpetas" },
      { id: "naming", label: "Nomenclatura" },
      { id: "coding-standards", label: "Estándares de Código" },
      { id: "commits", label: "Convención de Commits" },
      { id: "branches", label: "Estrategia de Branches" },
    ],
  },
  {
    id: "checklists",
    label: "Checklists",
    icon: <ShieldCheck className="w-4 h-4" />,
    sections: [
      { id: "checklist-project", label: "Nuevo Proyecto" },
      { id: "checklist-component", label: "Nuevo Componente" },
      { id: "checklist-deploy", label: "Deploy" },
      { id: "checklist-a11y", label: "Accesibilidad" },
      { id: "checklist-seo", label: "SEO" },
      { id: "checklist-perf", label: "Performance" },
    ],
  },
  {
    id: "templates",
    label: "Templates",
    icon: <Box className="w-4 h-4" />,
    sections: [
      { id: "component-tpl", label: "Componente" },
      { id: "page-tpl", label: "Página" },
      { id: "layout-tpl", label: "Layout" },
      { id: "adr-tpl", label: "ADR" },
    ],
  },
  {
    id: "documentation",
    label: "Documentación",
    icon: <BookOpen className="w-4 h-4" />,
    sections: [
      { id: "doc-strategy", label: "Estrategia de Documentación" },
      { id: "collaboration", label: "Modelo de Colaboración" },
      { id: "versioning", label: "Versionado" },
      { id: "review-criteria", label: "Criterios de Review" },
    ],
  },
];

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  onAgentSelect?: (agentId: string) => void;
}

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    architecture: true,
    agents: false,
    workflows: false,
    "design-system": false,
    standards: false,
    checklists: false,
    templates: false,
    documentation: false,
  });
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleGroup = (groupId: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  const handleSelect = (sectionId: string) => {
    onSectionChange(sectionId);
    setMobileOpen(false);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="px-5 py-4 border-b border-surface-200">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-ai-500 to-accent-600 flex items-center justify-center">
            <Brain className="w-4.5 h-4.5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-surface-900 text-sm leading-tight">AI Workspace</h1>
            <p className="text-xs text-surface-500">Platform v1.0</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-3 px-3">
        {navigationGroups.map((group) => (
          <div key={group.id} className="mb-1">
            <button
              onClick={() => toggleGroup(group.id)}
              className={cn(
                "w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-sm font-medium transition-colors",
                expandedGroups[group.id]
                  ? "text-surface-900 bg-surface-100"
                  : "text-surface-600 hover:text-surface-900 hover:bg-surface-50"
              )}
            >
              <span className="flex items-center gap-2">
                {group.icon}
                {group.label}
              </span>
              {expandedGroups[group.id] ? (
                <ChevronDown className="w-3.5 h-3.5 text-surface-400" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 text-surface-400" />
              )}
            </button>

            {expandedGroups[group.id] && (
              <div className="ml-5 mt-0.5 space-y-0.5 animate-slide-in">
                {group.sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => handleSelect(section.id)}
                    className={cn(
                      "w-full text-left px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors",
                      activeSection === section.id
                        ? "bg-ai-50 text-ai-700 font-semibold"
                        : "text-surface-500 hover:text-surface-800 hover:bg-surface-50"
                    )}
                  >
                    {section.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-3 left-3 z-50 p-2 rounded-lg bg-white shadow-md border border-surface-200"
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/30"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 z-40 lg:z-auto h-screen w-64 bg-white border-r border-surface-200 flex-shrink-0 transition-transform duration-300",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <SidebarContent />
      </aside>
    </>
  );
}
