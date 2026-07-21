import {
  Layers,
  Users,
  GitBranch,
  Palette,
  BookOpen,
  Settings,
  ShieldCheck,
  Box,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  FileText,
  Link2,
} from "lucide-react";
import React, { useState } from "react";
import { cn } from "@/utils/cn";
import { architectureData, standardsData, reviewCriteria } from "@/data/architecture";
import { agents, interactionMatrix, agentRules } from "@/data/agents";
import { workflows, checklists, designSystemData, templates } from "@/data/platform";
import { Badge, Card, CodeBlock } from "./ui";
import {
  FileDownloadButton,
  MultiFileDownloadButton,
  FullWorkspaceDownloadButton,
} from "./DownloadButton";
import {
  generateAgentFile,
  generateAgentsManifest,
  generateAgentsIndex,
  generateRuleFiles,
  generateStandardFiles,
  generateWorkflowFiles,
  generateChecklistFiles,
  generateTemplateFiles,
  generateDesignSystemFiles,
  generateDocsFiles,
  generateRootFiles,
} from "@/lib/fileGenerator";

/* ============================================================
   SECTION RENDERERS
   ============================================================ */

function SectionTitle({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle?: string }) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ai-500 to-accent-600 flex items-center justify-center text-white">
          {icon}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-surface-900">{title}</h2>
          {subtitle && <p className="text-sm text-surface-500 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      <div className="h-px bg-gradient-to-r from-ai-200 to-transparent mt-4" />
    </div>
  );
}

function AgentCard({ agent, onClick }: { agent: typeof agents[0]; onClick?: () => void }) {
  const tierColors: Record<string, string> = {
    core: "ai",
    specialist: "accent",
    support: "outline",
  };

  return (
    <Card
      title={agent.name}
      subtitle={`${agent.tier.charAt(0).toUpperCase() + agent.tier.slice(1)} · agents/${agent.id}.md`}
      badge={<Badge variant={tierColors[agent.tier] as never}>{agent.tier}</Badge>}
      className={cn("cursor-pointer transition-all duration-200", onClick && "hover:border-ai-300")}
    >
      <p className="text-sm text-surface-600 mb-3 line-clamp-2">{agent.description}</p>
      <div className="flex flex-wrap gap-1 mb-3">
        {agent.responsibilities.slice(0, 3).map((r, i) => (
          <span key={i} className="text-xs bg-surface-100 text-surface-600 px-2 py-0.5 rounded">
            {r.split(" ").slice(0, 3).join(" ")}...
          </span>
        ))}
        {agent.responsibilities.length > 3 && (
          <span className="text-xs text-ai-600 font-medium">+{agent.responsibilities.length - 3} más</span>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-1 text-xs text-ai-600 font-medium">
          Ver detalles <ArrowRight className="w-3 h-3" />
        </div>
        <FileDownloadButton
          file={generateAgentFile(agent)}
          label={`${agent.id}.md`}
          variant="outline"
          size="sm"
        />
      </div>
    </Card>
  );
}

function ChecklistView({ items, title }: { items: string[]; title: string }) {
  return (
    <div className="bg-white rounded-xl border border-surface-200 p-6">
      <h3 className="font-semibold text-surface-900 mb-4 flex items-center gap-2">
        <ShieldCheck className="w-5 h-5 text-ai-600" />
        {title}
      </h3>
      <div className="space-y-2">
        {items.map((item, i) => (
          <label key={i} className="flex items-start gap-3 p-2 rounded-lg hover:bg-surface-50 cursor-pointer transition-colors">
            <input type="checkbox" className="mt-0.5 rounded border-surface-300 text-ai-600 focus:ring-ai-500" />
            <span className="text-sm text-surface-700">{item.slice(2)}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function AgentDetailView({ agent }: { agent: typeof agents[0] }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-xl border border-surface-200 p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-ai-500 to-accent-600 flex items-center justify-center text-white text-lg font-bold">
            {agent.name.charAt(0)}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="text-xl font-bold text-surface-900">{agent.name}</h3>
              <Badge variant={agent.tier === "core" ? "ai" : agent.tier === "specialist" ? "accent" : "outline"}>
                {agent.tier}
              </Badge>
              <code className="text-xs text-surface-500 bg-surface-100 px-2 py-0.5 rounded">agents/{agent.id}.md</code>
            </div>
            <p className="text-sm text-surface-600 mt-1">{agent.description}</p>
          </div>
          <FileDownloadButton file={generateAgentFile(agent)} label="Descargar .md" variant="primary" size="md" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div>
            <h4 className="text-sm font-semibold text-surface-900 mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-success-500" />
              Responsabilidades ({agent.responsibilities.length})
            </h4>
            <ul className="space-y-1.5">
              {agent.responsibilities.map((r, i) => (
                <li key={i} className="text-sm text-surface-600 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-ai-400 mt-1.5 flex-shrink-0" />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-surface-900 mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-accent-500" />
              Entregables
            </h4>
            <div className="flex flex-wrap gap-2 mb-6">
              {agent.deliverables.map((d, i) => (
                <Badge key={i} variant="accent">{d}</Badge>
              ))}
            </div>

            <h4 className="text-sm font-semibold text-surface-900 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-warning-500" />
              Requiere Aprobación
            </h4>
            {agent.requiresApproval.length > 0 ? (
              <ul className="space-y-1.5">
                {agent.requiresApproval.map((a, i) => (
                  <li key={i} className="text-sm text-surface-600 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-warning-400 mt-1.5 flex-shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-surface-500 italic">Ninguna (autonomía total)</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   PAGE RENDERERS
   ============================================================ */

export function OverviewSection() {
  return (
    <div className="space-y-8 animate-fade-in">
      <SectionTitle
        icon={<Layers className="w-5 h-5" />}
        title="AI Workspace Platform"
        subtitle={architectureData.description}
      />

      <div className="bg-gradient-to-br from-ai-50 to-accent-50 rounded-2xl border border-ai-100 p-8">
        <div className="max-w-3xl">
          <h3 className="text-lg font-bold text-surface-900 mb-3">Visión de la Plataforma</h3>
          <p className="text-surface-700 leading-relaxed mb-4">
            El AI Workspace es una plataforma profesional, escalable y mantenible de agentes IA para el desarrollo
            de sitios web modernos con Astro. Diseñada como configuración GLOBAL para OpenCode y compartida por
            decenas de repositorios sincronizados.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <FullWorkspaceDownloadButton size="lg" />
            <span className="text-xs text-surface-500">
              Genera un <code className="bg-white/70 px-1.5 py-0.5 rounded">AI-Workspace-v1.0.0.zip</code> con toda la estructura de carpetas y archivos <code className="bg-white/70 px-1.5 py-0.5 rounded">.md</code>
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
            {[
              { label: "Agentes", value: "16" },
              { label: "Workflows", value: "6" },
              { label: "Checklists", value: "6" },
              { label: "Principios", value: "13" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-lg p-3 text-center border border-ai-100">
                <div className="text-2xl font-bold text-ai-600">{stat.value}</div>
                <div className="text-xs text-surface-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Arquitectura" subtitle="Phase 1" icon={<Layers className="w-5 h-5" />}>
          <p>Clean Architecture, SOLID, DRY, KISS, YAGNI. Basada en responsabilidades, no en lenguajes.</p>
        </Card>
        <Card title="Agentes" subtitle="Phase 2-3" icon={<Users className="w-5 h-5" />}>
          <p>16 agentes especializados con responsabilidades claras. Orquestación centralizada.</p>
        </Card>
        <Card title="Workflows" subtitle="Phase 10" icon={<GitBranch className="w-5 h-5" />}>
          <p>6 workflows completos: nuevo proyecto, componente, página, refactor, deploy, code review.</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title="Design System" subtitle="Reutilizable entre proyectos" icon={<Palette className="w-5 h-5" />}>
          <p>Tokens, componentes base, variantes, dark mode, animaciones. 12 componentes listos.</p>
        </Card>
        <Card title="Documentación" subtitle="Documentation First" icon={<BookOpen className="w-5 h-5" />}>
          <p>README, CHANGELOG, ADRs, Component Catalog, guías de colaboración, roadmap.</p>
        </Card>
      </div>
    </div>
  );
}

export function PrinciplesSection() {
  return (
    <div className="space-y-8 animate-fade-in">
      <SectionTitle
        icon={<Layers className="w-5 h-5" />}
        title="Principios de Diseño"
        subtitle="Los principios fundamentales que guían cada decisión en el AI Workspace"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {architectureData.principles.map((p) => (
          <Card
            key={p.id}
            title={p.name}
            className="hover:border-ai-200"
          >
            <p className="text-sm text-surface-600">{p.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function WorkspaceSection() {
  const ws = architectureData.workspaceStructure;
  const rootFiles = generateRootFiles();
  return (
    <div className="space-y-6 animate-fade-in">
      <SectionTitle
        icon={<Layers className="w-5 h-5" />}
        title="Estructura del AI Workspace"
        subtitle={ws.description}
      />

      <div className="flex flex-wrap items-center gap-3 p-4 bg-gradient-to-r from-ai-50 to-accent-50 rounded-xl border border-ai-200">
        <div className="flex-1 min-w-[200px]">
          <p className="text-sm font-semibold text-surface-900">Descargar workspace completo</p>
          <p className="text-xs text-surface-600 mt-0.5">
            ZIP con la estructura de carpetas y todos los archivos .md
          </p>
        </div>
        <FullWorkspaceDownloadButton size="md" />
      </div>

      <div className="flex flex-wrap items-center gap-3 p-4 bg-white rounded-xl border border-surface-200">
        <div className="flex-1 min-w-[200px]">
          <p className="text-sm font-semibold text-surface-900">Solo archivos raíz</p>
          <p className="text-xs text-surface-500 mt-0.5">README, CHANGELOG, ROADMAP, CONTRIBUTING, LICENSE, .gitignore</p>
        </div>
        <MultiFileDownloadButton files={rootFiles} zipName="AI-Workspace-root.zip" rootFolder="AI-Workspace" label={`Descargar (${rootFiles.length})`} />
      </div>

      <CodeBlock
        code={`AI-Workspace/
├── AGENTS.md              # Manifiesto principal de agentes
├── CHANGELOG.md           # Historial de cambios (SemVer)
├── README.md              # Documentación general
├── ROADMAP.md             # Plan de evolución
├── CONTRIBUTING.md        # Guía de contribución
├── LICENSE                # Licencia (MIT)
├── agents/                # Definiciones de agentes
├── rules/                 # Reglas de comportamiento
├── standards/             # Estándares técnicos
├── workflows/             # Workflows con checklists
├── templates/             # Templates reutilizables
├── prompts/               # Prompts optimizados
├── snippets/              # Snippets de código
├── design-system/         # Sistema de diseño
├── examples/              # Ejemplos de referencia
└── docs/                  # Documentación de la plataforma`}
        language="directory"
        title="AI-Workspace Structure"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ws.dirs.map((d) => (
          <Card
            key={d.name}
            title={d.name}
            badge={d.critical ? <Badge variant="danger">Crítico</Badge> : <Badge>Optional</Badge>}
          >
            <p className="text-sm text-surface-600">{d.desc}</p>
          </Card>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-surface-200 p-6">
        <h3 className="font-semibold text-surface-900 mb-4">Estrategia de Versionado</h3>
        <p className="text-sm text-surface-600 mb-4">
          {architectureData.versioning.strategy} — {architectureData.versioning.format}
        </p>
        <ul className="space-y-2">
          {architectureData.versioning.rules.map((r, i) => (
            <li key={i} className="text-sm text-surface-600 flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-ai-500 mt-0.5 flex-shrink-0" />
              {r}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ScalabilitySection() {
  return (
    <div className="space-y-6 animate-fade-in">
      <SectionTitle
        icon={<Layers className="w-5 h-5" />}
        title="Mecanismos de Escalabilidad"
        subtitle="La plataforma está diseñada para crecer durante años sin perder consistencia"
      />
      <DocDownloadBar filename="scalability.md" />
      <div className="space-y-4">
        {architectureData.scalabilityMechanism.mechanisms.map((m, i) => (
          <Card key={i} title={m.name}>
            <p className="text-sm text-surface-600">{m.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function AgentMapSection() {
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const agentFiles = [
    generateAgentsManifest(),
    generateAgentsIndex(),
    ...agents.map(generateAgentFile),
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <SectionTitle
        icon={<Users className="w-5 h-5" />}
        title="Mapa de Agentes"
        subtitle="16 agentes especializados organizados por responsabilidad · Cada agente es un archivo .md"
      />

      <div className="flex flex-wrap items-center gap-3 p-4 bg-white rounded-xl border border-surface-200">
        <div className="flex-1 min-w-[200px]">
          <p className="text-sm font-semibold text-surface-900">Descarga masiva</p>
          <p className="text-xs text-surface-500 mt-0.5">
            Incluye <code className="bg-surface-100 px-1 rounded">AGENTS.md</code>, <code className="bg-surface-100 px-1 rounded">agents/README.md</code> y un archivo <code className="bg-surface-100 px-1 rounded">.md</code> por agente ({agents.length} archivos).
          </p>
        </div>
        <MultiFileDownloadButton
          files={agentFiles}
          zipName="AI-Workspace-agents.zip"
          rootFolder="AI-Workspace"
          label={`Descargar ${agentFiles.length} archivos (.zip)`}
        />
      </div>

      {/* Core Agents */}
      <div>
        <h3 className="text-sm font-semibold text-ai-700 uppercase tracking-wider mb-3">Core Agents</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {agents.filter((a) => a.tier === "core").map((a) => (
            <div key={a.id} onClick={() => setSelectedAgent(selectedAgent === a.id ? null : a.id)}>
              <AgentCard agent={a} />
            </div>
          ))}
        </div>
      </div>

      {/* Specialist Agents */}
      <div>
        <h3 className="text-sm font-semibold text-accent-700 uppercase tracking-wider mb-3">Specialist Agents</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agents.filter((a) => a.tier === "specialist").map((a) => (
            <div key={a.id} onClick={() => setSelectedAgent(selectedAgent === a.id ? null : a.id)}>
              <AgentCard agent={a} />
            </div>
          ))}
        </div>
      </div>

      {/* Support Agents */}
      <div>
        <h3 className="text-sm font-semibold text-surface-700 uppercase tracking-wider mb-3">Support Agents</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agents.filter((a) => a.tier === "support").map((a) => (
            <div key={a.id} onClick={() => setSelectedAgent(selectedAgent === a.id ? null : a.id)}>
              <AgentCard agent={a} />
            </div>
          ))}
        </div>
      </div>

      {selectedAgent && (
        <AgentDetailView agent={agents.find((a) => a.id === selectedAgent)!} />
      )}
    </div>
  );
}

export function InteractionsSection() {
  return (
    <div className="space-y-6 animate-fade-in">
      <SectionTitle
        icon={<Users className="w-5 h-5" />}
        title="Interacciones entre Agentes"
        subtitle="Toda comunicación pasa por el Orchestrator — ninguna coordinación directa entre agentes"
      />
      <DocDownloadBar filename="interaction-matrix.md" label="Matriz de interacciones como Markdown" />

      <div className="bg-ai-50 border border-ai-200 rounded-xl p-4 mb-6">
        <div className="flex items-center gap-2 text-ai-800 font-medium text-sm">
          <AlertTriangle className="w-4 h-4" />
          Regla fundamental: Ningún agente coordina directamente con otro
        </div>
        <p className="text-sm text-ai-700 mt-1">
          Toda coordinación, delegación y resolución de conflictos pasa exclusivamente por el Orchestrator.
        </p>
      </div>

      {/* Architecture diagram */}
      <div className="bg-white rounded-xl border border-surface-200 p-6">
        <h3 className="font-semibold text-surface-900 mb-4">Diagrama de Arquitectura</h3>
        <div className="flex flex-col items-center space-y-4">
          {/* Orchestrator */}
          <div className="bg-gradient-to-r from-ai-500 to-accent-600 text-white rounded-xl px-6 py-3 font-bold shadow-lg">
            🧠 Orchestrator
          </div>

          {/* Arrows */}
          <div className="text-surface-400 text-2xl">↕</div>

          {/* Core */}
          <div className="flex flex-wrap justify-center gap-3">
            {["Architect", "Astro Specialist", "Frontend Engineer", "UI Designer"].map((name) => (
              <div key={name} className="bg-accent-100 text-accent-800 rounded-lg px-4 py-2 text-sm font-medium">
                {name}
              </div>
            ))}
          </div>

          <div className="text-surface-400 text-2xl">↕</div>

          {/* Specialist */}
          <div className="flex flex-wrap justify-center gap-3">
            {["Design System", "SEO", "A11y", "Performance", "GitHub Pages"].map((name) => (
              <div key={name} className="bg-ai-50 text-ai-700 border border-ai-200 rounded-lg px-4 py-2 text-sm font-medium">
                {name}
              </div>
            ))}
          </div>

          <div className="text-surface-400 text-2xl">↕</div>

          {/* Support */}
          <div className="flex flex-wrap justify-center gap-3">
            {["QA", "Reviewer", "Git", "Release", "Docs", "Research"].map((name) => (
              <div key={name} className="bg-surface-100 text-surface-700 rounded-lg px-4 py-2 text-sm font-medium">
                {name}
              </div>
            ))}
          </div>

          {/* Output */}
          <div className="text-surface-400 text-2xl">↓</div>
          <div className="bg-success-50 border border-success-200 text-success-700 rounded-xl px-6 py-3 font-medium">
            ✅ Sitio Web Deployado en GitHub Pages
          </div>
        </div>
      </div>

      {/* Interaction table */}
      <div className="bg-white rounded-xl border border-surface-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-surface-200">
          <h3 className="font-semibold text-surface-900">Matriz de Interacciones</h3>
        </div>
        <div className="divide-y divide-surface-100">
          {interactionMatrix.map((interaction, i) => (
            <div key={i} className="flex items-center gap-3 px-6 py-3 hover:bg-surface-50">
              <Badge variant={interaction.type === "delegates" ? "ai" : interaction.type === "provides" ? "accent" : interaction.type === "sends" ? "warning" : "success"} size="sm">
                {interaction.type}
              </Badge>
              <span className="text-sm font-medium text-surface-700 min-w-[140px]">{interaction.from}</span>
              <Link2 className="w-3.5 h-3.5 text-surface-400" />
              <span className="text-sm text-surface-600 min-w-[140px]">{interaction.to}</span>
              <span className="text-xs text-surface-400 ml-auto hidden md:block">{interaction.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function RulesSection() {
  const ruleFiles = generateRuleFiles();
  return (
    <div className="space-y-8 animate-fade-in">
      <SectionTitle
        icon={<Settings className="w-5 h-5" />}
        title="Reglas de los Agentes"
        subtitle="Reglas de comportamiento que todos los agentes deben seguir · Un archivo .md por categoría"
      />

      <div className="flex flex-wrap items-center gap-3 p-4 bg-white rounded-xl border border-surface-200">
        <div className="flex-1 min-w-[200px]">
          <p className="text-sm font-semibold text-surface-900">Descargar todas las reglas</p>
          <p className="text-xs text-surface-500 mt-0.5">Genera la carpeta <code className="bg-surface-100 px-1 rounded">rules/</code> con {ruleFiles.length} archivos.</p>
        </div>
        <MultiFileDownloadButton files={ruleFiles} zipName="AI-Workspace-rules.zip" rootFolder="AI-Workspace" label="Descargar rules/ (.zip)" />
      </div>

      {agentRules.map((category) => {
        const file = ruleFiles.find((f) => f.path === `rules/${category.category.toLowerCase()}.md`);
        return (
          <div key={category.category} className="bg-white rounded-xl border border-surface-200 p-6">
            <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
              <h3 className="font-semibold text-surface-900 flex items-center gap-2">
                <Settings className="w-5 h-5 text-accent-500" />
                {category.category}
                <code className="text-xs text-surface-500 bg-surface-100 px-2 py-0.5 rounded font-normal">rules/{category.category.toLowerCase()}.md</code>
              </h3>
              {file && <FileDownloadButton file={file} label=".md" />}
            </div>
            <ul className="space-y-2">
              {category.rules.map((rule, i) => (
                <li key={i} className="text-sm text-surface-600 flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-ai-100 text-ai-600 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export function AllWorkflowsSection() {
  const workflowFiles = generateWorkflowFiles();
  return (
    <div className="space-y-8 animate-fade-in">
      <SectionTitle
        icon={<GitBranch className="w-5 h-5" />}
        title="Workflows"
        subtitle="Workflows completos con pasos, responsables y criterios de aceptación"
      />

      <div className="flex flex-wrap items-center gap-3 p-4 bg-white rounded-xl border border-surface-200">
        <div className="flex-1 min-w-[200px]">
          <p className="text-sm font-semibold text-surface-900">Descargar todos los workflows</p>
          <p className="text-xs text-surface-500 mt-0.5">Carpeta <code className="bg-surface-100 px-1 rounded">workflows/</code> con {workflowFiles.length} archivos.</p>
        </div>
        <MultiFileDownloadButton files={workflowFiles} zipName="AI-Workspace-workflows.zip" rootFolder="AI-Workspace" label="Descargar workflows/ (.zip)" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.values(workflows).map((wf) => {
          const file = workflowFiles.find((f) => f.path === `workflows/${wf.id}.md`);
          return (
            <Card key={wf.id} title={wf.name} subtitle={`${wf.steps.length} pasos · workflows/${wf.id}.md`}>
              <p className="text-sm text-surface-600 mb-3">{wf.description}</p>
              <div className="space-y-1 mb-3">
                {wf.steps.slice(0, 4).map((step) => (
                  <div key={step.step} className="flex items-center gap-2 text-xs">
                    <span className="w-5 h-5 rounded-full bg-ai-100 text-ai-700 flex items-center justify-center font-bold flex-shrink-0">
                      {step.step}
                    </span>
                    <span className="text-surface-600 truncate">{step.agent}: {step.action.slice(0, 40)}...</span>
                  </div>
                ))}
                {wf.steps.length > 4 && (
                  <span className="text-xs text-ai-600 font-medium">+{wf.steps.length - 4} más pasos</span>
                )}
              </div>
              {file && <FileDownloadButton file={file} label=".md" />}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export function WorkflowDetailSection({ workflowId }: { workflowId: string }) {
  const wf = Object.values(workflows).find((w) => w.id === workflowId);
  if (!wf) return <div>Workflow no encontrado</div>;

  const file = generateWorkflowFiles().find((f) => f.path === `workflows/${wf.id}.md`)!;

  return (
    <div className="space-y-8 animate-fade-in">
      <SectionTitle
        icon={<GitBranch className="w-5 h-5" />}
        title={wf.name}
        subtitle={wf.description}
      />

      <div className="flex flex-wrap items-center gap-3 p-4 bg-white rounded-xl border border-surface-200">
        <div className="flex-1 min-w-[200px]">
          <p className="text-sm font-semibold text-surface-900">Este workflow como archivo</p>
          <code className="text-xs text-surface-500">workflows/{wf.id}.md</code>
        </div>
        <FileDownloadButton file={file} label="Descargar .md" variant="primary" size="md" />
      </div>

      <div className="space-y-4">
        {wf.steps.map((step) => (
          <Card key={step.step} title={`Paso ${step.step}`} subtitle={step.agent} className="border-l-4 border-l-ai-500">
            <p className="text-sm text-surface-700 mb-2">{step.action}</p>
            {step.deliverable && (
              <Badge variant="outline">Entregable: {step.deliverable}</Badge>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

export function TokensSection() {
  const { tokens } = designSystemData;
  const dsFiles = generateDesignSystemFiles();
  const tokensCss = dsFiles.find((f) => f.path === "design-system/tokens.css")!;
  const tokensMd = dsFiles.find((f) => f.path === "design-system/tokens.md")!;
  return (
    <div className="space-y-6 animate-fade-in">
      <SectionTitle
        icon={<Palette className="w-5 h-5" />}
        title="Design Tokens"
        subtitle="Tokens reutilizables entre todos los proyectos del workspace"
      />
      <div className="flex flex-wrap items-center gap-3 p-4 bg-white rounded-xl border border-surface-200">
        <div className="flex-1 min-w-[200px]">
          <p className="text-sm font-semibold text-surface-900">Descargar tokens</p>
          <p className="text-xs text-surface-500">Listos para copiar como <code className="bg-surface-100 px-1 rounded">src/styles/tokens.css</code></p>
        </div>
        <FileDownloadButton file={tokensCss} label="tokens.css" variant="primary" size="md" />
        <FileDownloadButton file={tokensMd} label="tokens.md" size="md" />
        <MultiFileDownloadButton files={dsFiles} zipName="AI-Workspace-design-system.zip" rootFolder="AI-Workspace" label={`design-system/ (${dsFiles.length})`} />
      </div>

      {/* Colors */}
      <div className="bg-white rounded-xl border border-surface-200 p-6">
        <h3 className="font-semibold text-surface-900 mb-4">Paleta de Colores</h3>
        <div className="space-y-6">
          <div>
            <p className="text-sm font-medium text-surface-700 mb-2">Primary</p>
            <div className="flex rounded-lg overflow-hidden">
              {Object.entries(tokens.colors.primary).map(([shade, color]) => (
                <div key={shade} className="flex-1 flex flex-col items-center py-3" style={{ backgroundColor: color }}>
                  <span className="text-xs font-mono" style={{ color: parseInt(shade) > 500 ? "white" : "black" }}>
                    {shade}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-surface-700 mb-2">Neutral</p>
            <div className="flex rounded-lg overflow-hidden">
              {Object.entries(tokens.colors.neutral).map(([shade, color]) => (
                <div key={shade} className="flex-1 flex flex-col items-center py-3" style={{ backgroundColor: color }}>
                  <span className="text-xs font-mono" style={{ color: parseInt(shade) > 500 ? "white" : "black" }}>
                    {shade}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-surface-700 mb-2">Semánticos</p>
            <div className="flex gap-4">
              {Object.entries(tokens.colors.semantic).map(([name, color]) => (
                <div key={name} className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-xl" style={{ backgroundColor: color }} />
                  <span className="text-xs text-surface-600 mt-1 capitalize">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Spacing */}
      <div className="bg-white rounded-xl border border-surface-200 p-6">
        <h3 className="font-semibold text-surface-900 mb-4">Espaciado</h3>
        <div className="space-y-3">
          {Object.entries(tokens.spacing).map(([name, value]) => (
            <div key={name} className="flex items-center gap-4">
              <span className="text-sm font-mono text-surface-500 w-12">{name}</span>
              <div className="h-6 bg-ai-200 rounded" style={{ width: value }} />
              <span className="text-sm text-surface-600">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Typography */}
      <div className="bg-white rounded-xl border border-surface-200 p-6">
        <h3 className="font-semibold text-surface-900 mb-4">Tipografía</h3>
        <div className="space-y-3">
          {Object.entries(tokens.typography.scale).map(([name, value]) => (
            <div key={name} className="flex items-baseline gap-4">
              <span className="text-sm font-mono text-surface-500 w-10">{name}</span>
              <span style={{ fontSize: value }}>{value} — The quick brown fox</span>
            </div>
          ))}
        </div>
      </div>

      {/* Border Radius & Shadows */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-surface-200 p-6">
          <h3 className="font-semibold text-surface-900 mb-4">Border Radius</h3>
          <div className="space-y-3">
            {Object.entries(tokens.borderRadius).map(([name, value]) => (
              <div key={name} className="flex items-center gap-4">
                <span className="text-sm font-mono text-surface-500 w-10">{name}</span>
                <div className="w-12 h-12 bg-ai-100" style={{ borderRadius: value }} />
                <span className="text-sm text-surface-600">{value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-surface-200 p-6">
          <h3 className="font-semibold text-surface-900 mb-4">Sombras</h3>
          <div className="space-y-4">
            {Object.entries(tokens.shadows).map(([name, value]) => (
              <div key={name} className="flex items-center gap-4">
                <span className="text-sm font-mono text-surface-500 w-10">{name}</span>
                <div className="w-12 h-12 bg-white" style={{ boxShadow: value }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ComponentsCatalogSection() {
  const dsFiles = generateDesignSystemFiles();
  const componentsMd = dsFiles.find((f) => f.path === "design-system/components.md")!;
  return (
    <div className="space-y-6 animate-fade-in">
      <SectionTitle
        icon={<Box className="w-5 h-5" />}
        title="Catálogo de Componentes"
        subtitle="12 componentes reutilizables con variantes y estados"
      />
      <div className="flex flex-wrap items-center gap-3 p-4 bg-white rounded-xl border border-surface-200">
        <div className="flex-1 min-w-[200px]">
          <p className="text-sm font-semibold text-surface-900">Descargar catálogo</p>
          <code className="text-xs text-surface-500">design-system/components.md</code>
        </div>
        <FileDownloadButton file={componentsMd} label="components.md" variant="primary" size="md" />
        <MultiFileDownloadButton files={dsFiles} zipName="AI-Workspace-design-system.zip" rootFolder="AI-Workspace" label={`design-system/ (${dsFiles.length})`} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {designSystemData.components.map((comp) => (
          <Card key={comp.name} title={comp.name} subtitle={comp.file}>
            {comp.variants && (
              <div className="mb-3">
                <p className="text-xs font-medium text-surface-500 mb-1">Variantes:</p>
                <div className="flex flex-wrap gap-1">
                  {comp.variants.map((v) => (
                    <Badge key={v} variant="outline">{v}</Badge>
                  ))}
                </div>
              </div>
            )}
            {comp.states && (
              <div>
                <p className="text-xs font-medium text-surface-500 mb-1">Estados:</p>
                <div className="flex flex-wrap gap-1">
                  {comp.states.map((s) => (
                    <span key={s} className="text-xs text-surface-500 bg-surface-100 px-1.5 py-0.5 rounded">{s}</span>
                  ))}
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

function StandardDownloadBar({ filename }: { filename: string }) {
  const files = generateStandardFiles();
  const file = files.find((f) => f.path === `standards/${filename}`);
  if (!file) return null;
  return (
    <div className="flex flex-wrap items-center gap-3 p-4 bg-white rounded-xl border border-surface-200">
      <div className="flex-1 min-w-[200px]">
        <p className="text-sm font-semibold text-surface-900">Descargar estándar</p>
        <code className="text-xs text-surface-500">standards/{filename}</code>
      </div>
      <FileDownloadButton file={file} label="Este .md" variant="primary" size="md" />
      <MultiFileDownloadButton files={files} zipName="AI-Workspace-standards.zip" rootFolder="AI-Workspace" label={`Todos (${files.length})`} />
    </div>
  );
}

export function FolderStructureSection() {
  return (
    <div className="space-y-6 animate-fade-in">
      <SectionTitle
        icon={<Settings className="w-5 h-5" />}
        title="Estructura de Carpetas"
        subtitle="Estructura estándar de un proyecto Astro generado por el AI Workspace"
      />
      <StandardDownloadBar filename="folder-structure.md" />
      <CodeBlock code={standardsData.folderStructure.structure} language="directory" title="Proyecto Astro" />
    </div>
  );
}

export function NamingSection() {
  return (
    <div className="space-y-6 animate-fade-in">
      <SectionTitle
        icon={<Settings className="w-5 h-5" />}
        title="Nomenclatura"
        subtitle="Convenciones de nombres para mantener consistencia"
      />
      <StandardDownloadBar filename="naming.md" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(standardsData.naming).map(([key, value]) => (
          <Card key={key} title={key.charAt(0).toUpperCase() + key.slice(1)}>
            <code className="text-sm bg-surface-100 px-2 py-1 rounded">{value}</code>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function CodingStandardsSection() {
  return (
    <div className="space-y-6 animate-fade-in">
      <SectionTitle
        icon={<Settings className="w-5 h-5" />}
        title="Estándares de Código"
        subtitle="Reglas para componentes, CSS y TypeScript"
      />
      <StandardDownloadBar filename="coding.md" />
      <div className="space-y-6">
        <div className="bg-white rounded-xl border border-surface-200 p-6">
          <h3 className="font-semibold text-surface-900 mb-4">Componentes</h3>
          <ul className="space-y-2">
            {standardsData.componentRules.map((r, i) => (
              <li key={i} className="text-sm text-surface-600 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-success-500 mt-0.5 flex-shrink-0" />
                {r}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white rounded-xl border border-surface-200 p-6">
          <h3 className="font-semibold text-surface-900 mb-4">CSS</h3>
          <ul className="space-y-2">
            {standardsData.cssRules.map((r, i) => (
              <li key={i} className="text-sm text-surface-600 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-success-500 mt-0.5 flex-shrink-0" />
                {r}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white rounded-xl border border-surface-200 p-6">
          <h3 className="font-semibold text-surface-900 mb-4">TypeScript</h3>
          <ul className="space-y-2">
            {standardsData.typescriptRules.map((r, i) => (
              <li key={i} className="text-sm text-surface-600 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-success-500 mt-0.5 flex-shrink-0" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function CommitsSection() {
  return (
    <div className="space-y-6 animate-fade-in">
      <SectionTitle
        icon={<Settings className="w-5 h-5" />}
        title="Convención de Commits"
        subtitle="Formato: type(scope): description"
      />
      <StandardDownloadBar filename="commits.md" />
      <CodeBlock code="feat(agents): add new accessibility audit workflow\nfix(css): resolve contrast ratio on dark mode\ndocs(standards): update naming conventions" language="text" title="Ejemplos de Commits" />
      <div className="bg-white rounded-xl border border-surface-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-surface-200">
          <h3 className="font-semibold text-surface-900">Tipos de Commit</h3>
        </div>
        <div className="divide-y divide-surface-100">
          {standardsData.commitConvention.types.map((t) => (
            <div key={t.type} className="flex items-center gap-3 px-6 py-3">
              <Badge variant="ai">{t.type}</Badge>
              <span className="text-sm text-surface-600">{t.desc}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-warning-50 border border-warning-200 rounded-xl p-4">
        <p className="text-sm text-warning-700">
          <strong>Breaking Changes:</strong> Agregar <code className="bg-warning-100 px-1 rounded">!</code> después del type
          <br />
          Ejemplo: <code className="bg-warning-100 px-1 rounded">feat(agents)!: add new orchestrator protocol</code>
        </p>
      </div>
    </div>
  );
}

export function BranchesSection() {
  return (
    <div className="space-y-6 animate-fade-in">
      <SectionTitle
        icon={<Settings className="w-5 h-5" />}
        title="Estrategia de Branches"
        subtitle="Modelo de branching para mantener orden en el repositorio"
      />
      <StandardDownloadBar filename="branches.md" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(standardsData.branchStrategy).map(([branch, desc]) => (
          <Card key={branch} title={branch}>
            <code className="text-sm text-surface-600">{desc}</code>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function ChecklistSection({ checklistId }: { checklistId: string }) {
  const checklistsMap: Record<string, { title: string; items: string[]; filename: string }> = {
    "checklist-project": { title: "Checklist: Nuevo Proyecto", items: checklists.newProject, filename: "new-project" },
    "checklist-component": { title: "Checklist: Nuevo Componente", items: checklists.newComponent, filename: "new-component" },
    "checklist-deploy": { title: "Checklist: Deploy", items: checklists.deploy, filename: "deploy" },
    "checklist-a11y": { title: "Checklist: Accesibilidad", items: checklists.accessibility, filename: "accessibility" },
    "checklist-seo": { title: "Checklist: SEO", items: checklists.seo, filename: "seo" },
    "checklist-perf": { title: "Checklist: Performance", items: checklists.performance, filename: "performance" },
  };

  const cl = checklistsMap[checklistId];
  if (!cl) return <div>Checklist no encontrado</div>;

  const allChecklistFiles = generateChecklistFiles();
  const file = allChecklistFiles.find((f) => f.path === `workflows/checklists/${cl.filename}.md`)!;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center gap-3 p-4 bg-white rounded-xl border border-surface-200">
        <div className="flex-1 min-w-[200px]">
          <p className="text-sm font-semibold text-surface-900">Descargar checklist</p>
          <code className="text-xs text-surface-500">workflows/checklists/{cl.filename}.md</code>
        </div>
        <FileDownloadButton file={file} label="Este .md" variant="primary" size="md" />
        <MultiFileDownloadButton
          files={allChecklistFiles}
          zipName="AI-Workspace-checklists.zip"
          rootFolder="AI-Workspace"
          label={`Todos (${allChecklistFiles.length})`}
        />
      </div>
      <ChecklistView items={cl.items} title={cl.title} />
    </div>
  );
}

export function TemplateSection({ templateId }: { templateId: string }) {
  const tplMap: Record<string, { title: string; content: string; language: string; filename: string }> = {
    "component-tpl": { title: "Template: Componente Astro", content: templates.component, language: "astro", filename: "component.astro" },
    "page-tpl": { title: "Template: Página Astro", content: templates.page, language: "astro", filename: "page.astro" },
    "layout-tpl": { title: "Template: Layout Base", content: templates.layout, language: "astro", filename: "layout.astro" },
  };

  const allTemplateFiles = generateTemplateFiles();

  if (templateId === "adr-tpl") {
    const file = allTemplateFiles.find((f) => f.path === "templates/adr.md")!;
    return (
      <div className="space-y-6 animate-fade-in">
        <SectionTitle icon={<FileText className="w-5 h-5" />} title="Template: ADR" subtitle="Architecture Decision Record" />
        <div className="flex flex-wrap items-center gap-3 p-4 bg-white rounded-xl border border-surface-200">
          <div className="flex-1 min-w-[200px]">
            <code className="text-xs text-surface-500">templates/adr.md</code>
          </div>
          <FileDownloadButton file={file} label="Descargar" variant="primary" size="md" />
          <MultiFileDownloadButton files={allTemplateFiles} zipName="AI-Workspace-templates.zip" rootFolder="AI-Workspace" label={`Todos (${allTemplateFiles.length})`} />
        </div>
        <CodeBlock code={file.content} language="markdown" title="adr.md" />
      </div>
    );
  }

  const tpl = tplMap[templateId];
  if (!tpl) return <div>Template no encontrado</div>;
  const file = allTemplateFiles.find((f) => f.path === `templates/${tpl.filename}`)!;

  return (
    <div className="space-y-6 animate-fade-in">
      <SectionTitle icon={<Box className="w-5 h-5" />} title={tpl.title} />
      <div className="flex flex-wrap items-center gap-3 p-4 bg-white rounded-xl border border-surface-200">
        <div className="flex-1 min-w-[200px]">
          <code className="text-xs text-surface-500">templates/{tpl.filename}</code>
        </div>
        <FileDownloadButton file={file} label="Descargar" variant="primary" size="md" />
        <MultiFileDownloadButton files={allTemplateFiles} zipName="AI-Workspace-templates.zip" rootFolder="AI-Workspace" label={`Todos (${allTemplateFiles.length})`} />
      </div>
      <CodeBlock code={tpl.content} language={tpl.language} title={tpl.filename} />
    </div>
  );
}

function DocDownloadBar({ filename, label }: { filename: string; label?: string }) {
  const docsFiles = generateDocsFiles();
  const file = docsFiles.find((f) => f.path === `docs/${filename}`);
  if (!file) return null;
  return (
    <div className="flex flex-wrap items-center gap-3 p-4 bg-white rounded-xl border border-surface-200">
      <div className="flex-1 min-w-[200px]">
        <p className="text-sm font-semibold text-surface-900">{label ?? "Descargar documento"}</p>
        <code className="text-xs text-surface-500">docs/{filename}</code>
      </div>
      <FileDownloadButton file={file} label="Este .md" variant="primary" size="md" />
      <MultiFileDownloadButton files={docsFiles} zipName="AI-Workspace-docs.zip" rootFolder="AI-Workspace" label={`docs/ (${docsFiles.length})`} />
    </div>
  );
}

export function DocumentationStrategySection() {
  return (
    <div className="space-y-6 animate-fade-in">
      <SectionTitle
        icon={<BookOpen className="w-5 h-5" />}
        title="Estrategia de Documentación"
        subtitle="Qué documentación mantiene cada agente"
      />
      <DocDownloadBar filename="documentation-strategy.md" />
      <div className="space-y-4">
        {architectureData.documentationStrategy.docs.map((doc) => (
          <Card key={doc.doc} title={doc.doc} subtitle={`Propietario: ${doc.owner}`}>
            <p className="text-sm text-surface-600">{doc.content}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function CollaborationSection() {
  return (
    <div className="space-y-6 animate-fade-in">
      <SectionTitle
        icon={<Users className="w-5 h-5" />}
        title="Modelo de Colaboración"
        subtitle={architectureData.collaborationModel.description}
      />
      <DocDownloadBar filename="collaboration-model.md" />

      <div className="bg-white rounded-xl border border-surface-200 p-6">
        <h3 className="font-semibold text-surface-900 mb-4">Flujo de Colaboración</h3>
        <div className="space-y-3">
          {architectureData.collaborationModel.flow.map((step) => (
            <div key={step.step} className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-ai-100 text-ai-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                {step.step}
              </div>
              <div className="flex-1">
                <span className="text-sm font-semibold text-surface-800">{step.actor}</span>
                <span className="text-sm text-surface-500 ml-2">→ {step.action}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-warning-50 border border-warning-200 rounded-xl p-6">
        <h3 className="font-semibold text-warning-800 mb-3 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Triggers de Aprobación
        </h3>
        <ul className="space-y-2">
          {architectureData.collaborationModel.approvalTriggers.map((trigger, i) => (
            <li key={i} className="text-sm text-warning-700 flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-warning-500 mt-1.5 flex-shrink-0" />
              {trigger}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function VersioningSection() {
  return (
    <div className="space-y-6 animate-fade-in">
      <SectionTitle
        icon={<BookOpen className="w-5 h-5" />}
        title="Versionado"
        subtitle={`Estrategia: ${architectureData.versioning.strategy}`}
      />
      <DocDownloadBar filename="versioning.md" />
      <div className="bg-white rounded-xl border border-surface-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-danger-50 rounded-lg border border-danger-200">
            <div className="text-3xl font-bold text-danger-600">MAJOR</div>
            <p className="text-sm text-danger-700 mt-2">Cambios incompatibles con versiones anteriores</p>
          </div>
          <div className="text-center p-4 bg-warning-50 rounded-lg border border-warning-200">
            <div className="text-3xl font-bold text-warning-600">MINOR</div>
            <p className="text-sm text-warning-700 mt-2">Nuevas funcionalidades compatibles</p>
          </div>
          <div className="text-center p-4 bg-success-50 rounded-lg border border-success-200">
            <div className="text-3xl font-bold text-success-600">PATCH</div>
            <p className="text-sm text-success-700 mt-2">Correcciones y mejoras menores</p>
          </div>
        </div>
      </div>
      <p className="text-sm text-surface-500">
        Formato de CHANGELOG: <a href="https://keepachangelog.com/" target="_blank" rel="noopener noreferrer" className="text-ai-600 underline">Keep a Changelog</a>
      </p>
    </div>
  );
}

export function ReviewCriteriaSection() {
  const criteria = reviewCriteria;
  return (
    <div className="space-y-6 animate-fade-in">
      <SectionTitle
        icon={<ShieldCheck className="w-5 h-5" />}
        title="Criterios de Review"
        subtitle="Checklists de validación para cada área"
      />
      <DocDownloadBar filename="review-criteria.md" />
      <div className="space-y-6">
        {Object.entries(criteria).map(([key, items]) => (
          <ChecklistView key={key} items={items.map((i) => `□ ${i}`)} title={key.charAt(0).toUpperCase() + key.slice(1)} />
        ))}
      </div>
    </div>
  );
}
