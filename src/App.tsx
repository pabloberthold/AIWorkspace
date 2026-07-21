import { useState, useMemo, useCallback } from "react";
import { Sidebar } from "./components/Sidebar";
import { FullWorkspaceDownloadButton } from "./components/DownloadButton";
import {
  OverviewSection,
  PrinciplesSection,
  WorkspaceSection,
  ScalabilitySection,
  AgentMapSection,
  InteractionsSection,
  RulesSection,
  AllWorkflowsSection,
  WorkflowDetailSection,
  TokensSection,
  ComponentsCatalogSection,
  FolderStructureSection,
  NamingSection,
  CodingStandardsSection,
  CommitsSection,
  BranchesSection,
  ChecklistSection,
  TemplateSection,
  DocumentationStrategySection,
  CollaborationSection,
  VersioningSection,
  ReviewCriteriaSection,
} from "./components/ContentSections";

const sectionComponents: Record<string, () => React.ReactNode> = {
  overview: OverviewSection,
  principles: PrinciplesSection,
  workspace: WorkspaceSection,
  scalability: ScalabilitySection,
  "agent-map": AgentMapSection,
  interactions: InteractionsSection,
  rules: RulesSection,
  "all-workflows": AllWorkflowsSection,
  "new-project": () => <WorkflowDetailSection workflowId="new-project" />,
  "new-component": () => <WorkflowDetailSection workflowId="new-component" />,
  "new-page": () => <WorkflowDetailSection workflowId="new-page" />,
  deploy: () => <WorkflowDetailSection workflowId="deploy" />,
  refactor: () => <WorkflowDetailSection workflowId="refactor" />,
  "code-review": () => <WorkflowDetailSection workflowId="code-review" />,
  tokens: TokensSection,
  "components-catalog": ComponentsCatalogSection,
  "folder-structure": FolderStructureSection,
  naming: NamingSection,
  "coding-standards": CodingStandardsSection,
  commits: CommitsSection,
  branches: BranchesSection,
  "checklist-project": () => <ChecklistSection checklistId="checklist-project" />,
  "checklist-component": () => <ChecklistSection checklistId="checklist-component" />,
  "checklist-deploy": () => <ChecklistSection checklistId="checklist-deploy" />,
  "checklist-a11y": () => <ChecklistSection checklistId="checklist-a11y" />,
  "checklist-seo": () => <ChecklistSection checklistId="checklist-seo" />,
  "checklist-perf": () => <ChecklistSection checklistId="checklist-perf" />,
  "component-tpl": () => <TemplateSection templateId="component-tpl" />,
  "page-tpl": () => <TemplateSection templateId="page-tpl" />,
  "layout-tpl": () => <TemplateSection templateId="layout-tpl" />,
  "adr-tpl": () => <TemplateSection templateId="adr-tpl" />,
  "doc-strategy": DocumentationStrategySection,
  collaboration: CollaborationSection,
  versioning: VersioningSection,
  "review-criteria": ReviewCriteriaSection,
};

export default function App() {
  const [activeSection, setActiveSection] = useState("overview");

  const Component = useMemo(() => sectionComponents[activeSection], [activeSection]);
  const handleSectionChange = useCallback((section: string) => {
    setActiveSection(section);
  }, []);

  return (
    <div className="flex min-h-screen bg-surface-50">
      <Sidebar activeSection={activeSection} onSectionChange={handleSectionChange} />

      <main className="flex-1 lg:ml-0 min-w-0">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-surface-200 px-6 py-3">
          <div className="flex items-center gap-3 lg:pl-0 pl-10">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-sm font-semibold text-surface-900">AI Workspace</span>
              <span className="text-surface-300">/</span>
              <span className="text-sm text-surface-500 capitalize truncate">
                {activeSection.replace(/-/g, " ")}
              </span>
            </div>
            <div className="ml-auto hidden sm:block">
              <FullWorkspaceDownloadButton size="sm" />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-6 lg:p-8 max-w-6xl">
          {Component ? <Component /> : (
            <div className="flex items-center justify-center h-64 text-surface-400">
              <div className="text-center">
                <p className="text-lg font-medium">Sección en desarrollo</p>
                <p className="text-sm mt-1">Esta sección estará disponible próximamente.</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
