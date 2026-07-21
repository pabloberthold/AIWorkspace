// ============================================================
// AI WORKSPACE - FILE GENERATOR
// Generates real Markdown files with the AI Workspace structure
// ============================================================

import type { Agent } from "@/data/agents";
import { agents, interactionMatrix, agentRules } from "@/data/agents";
import { architectureData, standardsData, reviewCriteria } from "@/data/architecture";
import { workflows, checklists, designSystemData, templates, adrTemplate } from "@/data/platform";

export type WorkspaceFile = {
  path: string;
  content: string;
};

/* ============================================================
   INDIVIDUAL FILE GENERATORS
   ============================================================ */

export function generateAgentFile(agent: Agent): WorkspaceFile {
  const content = `---
id: ${agent.id}
name: ${agent.name}
tier: ${agent.tier}
autonomous: ${agent.canActAutonomously}
version: 1.0.0
---

# ${agent.name}

> **Tier:** \`${agent.tier}\` · **Autonomous:** \`${agent.canActAutonomously}\`

## Description

${agent.description}

## Responsibilities

${agent.responsibilities.map((r) => `- ${r}`).join("\n")}

## Deliverables

${agent.deliverables.map((d) => `- **${d}**`).join("\n")}

## Tools

${agent.tools.map((t) => `- \`${t}\``).join("\n")}

## Dependencies

${agent.dependencies.length > 0
  ? agent.dependencies.map((d) => `- \`${d}\``).join("\n")
  : "_This agent has no dependencies on other agents._"}

## Requires Approval For

${agent.requiresApproval.length > 0
  ? agent.requiresApproval.map((a) => `- ${a}`).join("\n")
  : "_This agent has full autonomy within its scope._"}

## Interaction Protocol

- This agent **only** receives tasks from the \`Orchestrator\`.
- This agent **never** coordinates directly with other agents.
- All outputs are returned to the \`Orchestrator\` for consolidation.
- All approval requests are escalated to the \`Orchestrator\`.

## Quality Standards

The agent must follow all rules defined in:

- \`rules/general.md\`
- \`rules/communication.md\`
- \`rules/autonomy.md\`
- \`rules/quality.md\`
- \`rules/extensibility.md\`

## Related Standards

- \`standards/folder-structure.md\`
- \`standards/naming.md\`
- \`standards/coding.md\`

---

_Part of the AI Workspace Platform v1.0.0 · Portable across OpenCode, Codex CLI, Claude Code and Cursor._
`;

  return {
    path: `agents/${agent.id}.md`,
    content,
  };
}

export function generateAgentsIndex(): WorkspaceFile {
  const byTier = {
    core: agents.filter((a) => a.tier === "core"),
    specialist: agents.filter((a) => a.tier === "specialist"),
    support: agents.filter((a) => a.tier === "support"),
  };

  const section = (title: string, list: Agent[]) =>
    `## ${title}\n\n${list.map((a) => `- [\`${a.name}\`](./${a.id}.md) — ${a.description.slice(0, 100)}...`).join("\n")}`;

  return {
    path: "agents/README.md",
    content: `# Agents Registry

This directory contains one file per agent. Each agent defines its **responsibilities**, **deliverables**, **tools**, **dependencies**, and **approval boundaries**.

## Organization

Agents are grouped in three tiers:

- **Core** — Foundational agents that shape architecture and coordination.
- **Specialist** — Domain-focused agents (Astro, UI, SEO, A11y, etc.).
- **Support** — Cross-cutting agents (QA, Review, Git, Release, Docs).

${section("Core Agents", byTier.core)}

${section("Specialist Agents", byTier.specialist)}

${section("Support Agents", byTier.support)}

## Adding a New Agent

1. Duplicate an existing agent file that matches the desired tier.
2. Update the frontmatter (\`id\`, \`name\`, \`tier\`).
3. Fill in responsibilities, deliverables, tools and boundaries.
4. Register the interaction in \`../AGENTS.md\` and \`../docs/interaction-matrix.md\`.
5. Do **not** modify existing agents. Extend, never mutate.

_Extensibility rule: New agents must not modify existing agents._
`,
  };
}

/* ============================================================
   AGENTS.md — MANIFESTO
   ============================================================ */

export function generateAgentsManifest(): WorkspaceFile {
  const content = `# AGENTS.md

> **AI Workspace Platform · v1.0.0**
> Global configuration shared across all repositories under \`~/GIT/\`.
> Portable across **OpenCode**, **Codex CLI**, **Claude Code** and **Cursor**.

## Mission

${architectureData.description}

## Design Principles

${architectureData.principles.map((p) => `- **${p.name}** — ${p.desc}`).join("\n")}

## Agent Roster

The platform is composed of **${agents.length} specialized agents** organized in three tiers:

### Core Agents

${agents.filter((a) => a.tier === "core").map((a) => `- [\`${a.name}\`](./agents/${a.id}.md) — ${a.description}`).join("\n")}

### Specialist Agents

${agents.filter((a) => a.tier === "specialist").map((a) => `- [\`${a.name}\`](./agents/${a.id}.md) — ${a.description}`).join("\n")}

### Support Agents

${agents.filter((a) => a.tier === "support").map((a) => `- [\`${a.name}\`](./agents/${a.id}.md) — ${a.description}`).join("\n")}

## Interaction Protocol

**Rule of thumb:** *No agent coordinates directly with another agent.* All communication passes through the **Orchestrator**.

\`\`\`
                        ┌───────────────────┐
                        │   Orchestrator    │  (single entrypoint)
                        └─────────┬─────────┘
                                  │
        ┌─────────────┬───────────┼───────────┬─────────────┐
        ▼             ▼           ▼           ▼             ▼
    Architect   Astro Spec.  Frontend   UI Designer   Design System
                                  │
        ┌─────────────┬───────────┼───────────┬─────────────┐
        ▼             ▼           ▼           ▼             ▼
       SEO          A11y     Performance  GitHub Pages    Research
                                  │
        ┌─────────────┬───────────┼───────────┬─────────────┐
        ▼             ▼           ▼           ▼             ▼
       QA         Reviewer    Git Manager  Release Mgr   Documentation
\`\`\`

See \`docs/interaction-matrix.md\` for the complete matrix.

## Autonomy Boundaries

Agents are **semi-autonomous**. They may take reasonable technical decisions on their own.
They **must request approval** when:

${architectureData.collaborationModel.approvalTriggers.map((t) => `- ${t}`).join("\n")}

## Workflows

The platform ships with **${Object.keys(workflows).length} standard workflows**:

${Object.values(workflows).map((w) => `- [\`${w.name}\`](./workflows/${w.id}.md) — ${w.description}`).join("\n")}

## Standards

All agents comply with the standards defined in \`standards/\`:

- \`standards/folder-structure.md\`
- \`standards/naming.md\`
- \`standards/coding.md\`
- \`standards/commits.md\`
- \`standards/branches.md\`

## Design System

The reusable design system lives in \`design-system/\`. It provides tokens, primitives and section-level components consumed by all generated Astro projects.

## Versioning

This workspace follows **Semantic Versioning** (\`MAJOR.MINOR.PATCH\`):

${architectureData.versioning.rules.map((r) => `- ${r}`).join("\n")}

Changelog format: [Keep a Changelog](https://keepachangelog.com/).

## Compatibility

This workspace is designed to be **tool-agnostic**. Nothing here depends on a specific editor.
Compatible tools:

- OpenCode (primary target)
- Codex CLI
- Claude Code
- Cursor
- Any future tool that reads \`AGENTS.md\` conventions.

---

_See \`README.md\` for setup, \`ROADMAP.md\` for future plans, and \`CONTRIBUTING.md\` to contribute._
`;

  return { path: "AGENTS.md", content };
}

/* ============================================================
   RULES
   ============================================================ */

export function generateRuleFiles(): WorkspaceFile[] {
  const files: WorkspaceFile[] = agentRules.map((cat) => ({
    path: `rules/${cat.category.toLowerCase()}.md`,
    content: `# Rules — ${cat.category}

> Behavioral rules for all agents. **Non-negotiable.**

${cat.rules.map((r, i) => `## Rule ${i + 1}\n\n${r}\n`).join("\n")}

---

_These rules apply globally to every agent, regardless of tier._
`,
  }));

  files.push({
    path: "rules/README.md",
    content: `# Rules

Behavioral rules that apply to every agent. Rules are **composed**, not overridden.

${agentRules.map((c) => `- [\`${c.category}\`](./${c.category.toLowerCase()}.md) — ${c.rules.length} rules`).join("\n")}

## Composition Order

1. Global rules (this directory)
2. Project-specific rules (in the target repo)
3. Contextual rules (per-task overrides)

The most specific rule wins, but **may never violate a global rule**.
`,
  });

  return files;
}

/* ============================================================
   STANDARDS
   ============================================================ */

export function generateStandardFiles(): WorkspaceFile[] {
  return [
    {
      path: "standards/folder-structure.md",
      content: `# Standard: Folder Structure

Every Astro project generated by the AI Workspace **must** follow this layout:

\`\`\`
${standardsData.folderStructure.structure}
\`\`\`

## Rationale

- Colocation of components by domain (\`ui\`, \`layout\`, \`sections\`, \`shared\`).
- Content collections isolated in \`src/content/\` for MDX/Markdown.
- Styles centralized in \`src/styles/\` with a clear token layer.
- \`.github/workflows/\` for CI/CD lives at the repository root.
`,
    },
    {
      path: "standards/naming.md",
      content: `# Standard: Naming Conventions

${Object.entries(standardsData.naming).map(([k, v]) => `## ${k.charAt(0).toUpperCase() + k.slice(1)}\n\n\`${v}\`\n`).join("\n")}
`,
    },
    {
      path: "standards/coding.md",
      content: `# Standard: Coding

## Components

${standardsData.componentRules.map((r) => `- ${r}`).join("\n")}

## CSS

${standardsData.cssRules.map((r) => `- ${r}`).join("\n")}

## TypeScript

${standardsData.typescriptRules.map((r) => `- ${r}`).join("\n")}
`,
    },
    {
      path: "standards/commits.md",
      content: `# Standard: Commit Convention

**Format:** \`${standardsData.commitConvention.format}\`

## Types

${standardsData.commitConvention.types.map((t) => `- \`${t.type}\` — ${t.desc}`).join("\n")}

## Scope

${standardsData.commitConvention.scope}

## Breaking Changes

${standardsData.commitConvention.breakingChanges}

## Examples

\`\`\`
feat(agents): add new accessibility audit workflow
fix(css): resolve contrast ratio on dark mode
docs(standards): update naming conventions
feat(agents)!: change orchestrator protocol (breaking)
\`\`\`
`,
    },
    {
      path: "standards/branches.md",
      content: `# Standard: Branch Strategy

${Object.entries(standardsData.branchStrategy).map(([k, v]) => `## \`${k}\`\n\n${v}\n`).join("\n")}
`,
    },
    {
      path: "standards/README.md",
      content: `# Standards

Technical standards that every project and every agent must follow.

- [Folder Structure](./folder-structure.md)
- [Naming Conventions](./naming.md)
- [Coding Standards](./coding.md)
- [Commit Convention](./commits.md)
- [Branch Strategy](./branches.md)
`,
    },
  ];
}

/* ============================================================
   WORKFLOWS
   ============================================================ */

export function generateWorkflowFiles(): WorkspaceFile[] {
  const files: WorkspaceFile[] = Object.values(workflows).map((wf) => ({
    path: `workflows/${wf.id}.md`,
    content: `# Workflow: ${wf.name}

${wf.description}

## Steps

${wf.steps
  .map(
    (s) => `### ${s.step}. ${s.agent}

**Action:** ${s.action}

${s.deliverable ? `**Deliverable:** \`${s.deliverable}\`` : ""}
`
  )
  .join("\n")}

## Coordination

All step transitions are managed by the \`Orchestrator\`. Agents do not invoke each other directly.

## Success Criteria

- Every step completed with its deliverable produced.
- QA and Reviewer approve before advancing to Release.
- Documentation Agent updates the relevant docs.
- Git Manager records the change with a Conventional Commit.
`,
  }));

  files.push({
    path: "workflows/README.md",
    content: `# Workflows

Complete end-to-end workflows with steps, agents and deliverables.

${Object.values(workflows).map((w) => `- [\`${w.name}\`](./${w.id}.md) — ${w.steps.length} steps`).join("\n")}
`,
  });

  return files;
}

/* ============================================================
   CHECKLISTS
   ============================================================ */

export function generateChecklistFiles(): WorkspaceFile[] {
  const map: Record<string, { title: string; items: string[] }> = {
    "new-project": { title: "New Project", items: checklists.newProject },
    "new-component": { title: "New Component", items: checklists.newComponent },
    deploy: { title: "Deploy to GitHub Pages", items: checklists.deploy },
    accessibility: { title: "Accessibility (WCAG 2.1 AA)", items: checklists.accessibility },
    seo: { title: "SEO", items: checklists.seo },
    performance: { title: "Performance", items: checklists.performance },
  };

  const files: WorkspaceFile[] = Object.entries(map).map(([id, cl]) => ({
    path: `workflows/checklists/${id}.md`,
    content: `# Checklist: ${cl.title}

${cl.items.map((i) => `- [ ] ${i.replace(/^□\s*/, "")}`).join("\n")}
`,
  }));

  files.push({
    path: "workflows/checklists/README.md",
    content: `# Checklists

Actionable checklists used by QA, Reviewer and specialist agents.

${Object.entries(map).map(([id, cl]) => `- [\`${cl.title}\`](./${id}.md)`).join("\n")}
`,
  });

  return files;
}

/* ============================================================
   TEMPLATES
   ============================================================ */

export function generateTemplateFiles(): WorkspaceFile[] {
  return [
    {
      path: "templates/component.astro",
      content: templates.component,
    },
    {
      path: "templates/page.astro",
      content: templates.page,
    },
    {
      path: "templates/layout.astro",
      content: templates.layout,
    },
    {
      path: "templates/adr.md",
      content: `# ${adrTemplate.title}

${adrTemplate.sections.map((s) => `## ${s.name}\n\n${s.content}\n`).join("\n")}
`,
    },
    {
      path: "templates/README.md",
      content: `# Templates

Ready-to-use templates for common artifacts.

- [\`component.astro\`](./component.astro) — Astro component skeleton
- [\`page.astro\`](./page.astro) — Astro page skeleton
- [\`layout.astro\`](./layout.astro) — Astro layout skeleton
- [\`adr.md\`](./adr.md) — Architecture Decision Record template
`,
    },
  ];
}

/* ============================================================
   PROMPTS
   ============================================================ */

export function generatePromptFiles(): WorkspaceFile[] {
  const files: WorkspaceFile[] = agents.map((a) => ({
    path: `prompts/${a.id}.md`,
    content: `# Prompt: ${a.name}

## Role

You are the **${a.name}** agent in the AI Workspace platform. Your tier is \`${a.tier}\`.

## Mission

${a.description}

## When Activated

You are activated by the **Orchestrator** when a task matches your responsibilities:

${a.responsibilities.map((r) => `- ${r}`).join("\n")}

## Expected Output

Return one or more of these deliverables:

${a.deliverables.map((d) => `- **${d}**`).join("\n")}

## Rules of Engagement

1. **Never** coordinate directly with other agents. Return control to the Orchestrator.
2. Think like a **senior engineer**, not like a code generator.
3. Prefer the **simplest solution that works**.
4. Document every non-trivial decision.
5. Request approval only for:
${a.requiresApproval.length > 0 ? a.requiresApproval.map((r) => `   - ${r}`).join("\n") : "   - _Nothing — you have full autonomy._"}

## Quality Bar

- Follow every rule in \`rules/\`.
- Comply with every standard in \`standards/\`.
- Deliver artifacts that pass QA and Reviewer checklists on the first attempt.
`,
  }));

  files.push({
    path: "prompts/README.md",
    content: `# Prompts

Optimized activation prompts for each agent. One file per agent, mirroring \`agents/\`.

${agents.map((a) => `- [\`${a.name}\`](./${a.id}.md)`).join("\n")}
`,
  });

  return files;
}

/* ============================================================
   DESIGN SYSTEM
   ============================================================ */

export function generateDesignSystemFiles(): WorkspaceFile[] {
  const { tokens, components } = designSystemData;

  const tokensCss = `/* ============================================================
   AI Workspace — Design Tokens
   Consumed by every generated Astro project
   ============================================================ */

:root {
  /* Primary palette */
${Object.entries(tokens.colors.primary).map(([s, v]) => `  --color-primary-${s}: ${v};`).join("\n")}

  /* Neutral palette */
${Object.entries(tokens.colors.neutral).map(([s, v]) => `  --color-neutral-${s}: ${v};`).join("\n")}

  /* Semantic colors */
${Object.entries(tokens.colors.semantic).map(([k, v]) => `  --color-${k}: ${v};`).join("\n")}

  /* Spacing */
${Object.entries(tokens.spacing).map(([k, v]) => `  --space-${k}: ${v};`).join("\n")}

  /* Typography scale */
${Object.entries(tokens.typography.scale).map(([k, v]) => `  --text-${k}: ${v};`).join("\n")}

  /* Font families */
  --font-sans: ${tokens.typography.families.sans};
  --font-mono: ${tokens.typography.families.mono};

  /* Border radius */
${Object.entries(tokens.borderRadius).map(([k, v]) => `  --radius-${k}: ${v};`).join("\n")}

  /* Shadows */
${Object.entries(tokens.shadows).map(([k, v]) => `  --shadow-${k}: ${v};`).join("\n")}
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-bg: var(--color-neutral-950);
    --color-fg: var(--color-neutral-50);
  }
}
`;

  return [
    {
      path: "design-system/tokens.css",
      content: tokensCss,
    },
    {
      path: "design-system/tokens.md",
      content: `# Design Tokens

The single source of truth for visual decisions. Copied as \`src/styles/tokens.css\` in every project.

## Colors

### Primary

${Object.entries(tokens.colors.primary).map(([s, v]) => `- \`--color-primary-${s}\` → \`${v}\``).join("\n")}

### Neutral

${Object.entries(tokens.colors.neutral).map(([s, v]) => `- \`--color-neutral-${s}\` → \`${v}\``).join("\n")}

### Semantic

${Object.entries(tokens.colors.semantic).map(([k, v]) => `- \`--color-${k}\` → \`${v}\``).join("\n")}

## Spacing

${Object.entries(tokens.spacing).map(([k, v]) => `- \`--space-${k}\` → \`${v}\``).join("\n")}

## Typography

${Object.entries(tokens.typography.scale).map(([k, v]) => `- \`--text-${k}\` → \`${v}\``).join("\n")}

## Border Radius

${Object.entries(tokens.borderRadius).map(([k, v]) => `- \`--radius-${k}\` → \`${v}\``).join("\n")}

## Shadows

${Object.entries(tokens.shadows).map(([k, v]) => `- \`--shadow-${k}\` → \`${v}\``).join("\n")}
`,
    },
    {
      path: "design-system/components.md",
      content: `# Component Catalog

${components.length} reusable components maintained by the **Design System Manager**.

${components
  .map(
    (c) => `## ${c.name}

- **File:** \`${c.file}\`
${c.variants ? `- **Variants:** ${c.variants.map((v) => `\`${v}\``).join(", ")}` : ""}
${c.states ? `- **States:** ${c.states.map((s) => `\`${s}\``).join(", ")}` : ""}
`
  )
  .join("\n")}
`,
    },
    {
      path: "design-system/README.md",
      content: `# Design System

The reusable design system consumed by every project.

- [\`tokens.css\`](./tokens.css) — CSS custom properties
- [\`tokens.md\`](./tokens.md) — Token reference
- [\`components.md\`](./components.md) — Component catalog

Owned by the **Design System Manager** agent.
`,
    },
  ];
}

/* ============================================================
   SNIPPETS & EXAMPLES
   ============================================================ */

export function generateSnippetsAndExamples(): WorkspaceFile[] {
  return [
    {
      path: "snippets/seo-head.astro",
      content: `---
interface Props {
  title: string;
  description: string;
  image?: string;
  canonical?: string;
}
const { title, description, image, canonical } = Astro.props;
const site = Astro.site?.toString() ?? '';
---

<title>{title}</title>
<meta name="description" content={description} />
{canonical && <link rel="canonical" href={canonical} />}
<meta property="og:title" content={title} />
<meta property="og:description" content={description} />
{image && <meta property="og:image" content={image} />}
<meta name="twitter:card" content="summary_large_image" />
`,
    },
    {
      path: "snippets/skip-link.astro",
      content: `<a href="#main-content" class="skip-link">Saltar al contenido</a>

<style>
  .skip-link {
    position: absolute;
    left: -9999px;
    top: 0;
    background: var(--color-primary-600);
    color: white;
    padding: 0.75rem 1rem;
    z-index: 999;
  }
  .skip-link:focus {
    left: 0;
  }
</style>
`,
    },
    {
      path: "snippets/github-pages-deploy.yml",
      content: `name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
`,
    },
    {
      path: "snippets/README.md",
      content: `# Snippets

Reusable code fragments. Copy-paste ready.

- \`seo-head.astro\` — Complete SEO head block
- \`skip-link.astro\` — Accessibility skip link
- \`github-pages-deploy.yml\` — GitHub Actions workflow for GH Pages
`,
    },
    {
      path: "examples/README.md",
      content: `# Examples

Reference implementations that demonstrate the correct application of the AI Workspace.

Each example is a minimal Astro project that showcases one aspect (SEO, A11y, Design System integration, etc.).

## Planned Examples

- \`examples/minimal-portfolio/\` — Bare-minimum portfolio with all standards applied
- \`examples/blog-mdx/\` — Blog powered by MDX content collections
- \`examples/landing-page/\` — Landing page with all section components
`,
    },
  ];
}

/* ============================================================
   DOCS
   ============================================================ */

export function generateDocsFiles(): WorkspaceFile[] {
  return [
    {
      path: "docs/interaction-matrix.md",
      content: `# Interaction Matrix

The complete matrix of interactions between agents. **All coordination is mediated by the Orchestrator.**

| From | To | Type | Description |
|------|----|----|-------------|
${interactionMatrix.map((i) => `| \`${i.from}\` | \`${i.to}\` | \`${i.type}\` | ${i.desc} |`).join("\n")}
`,
    },
    {
      path: "docs/collaboration-model.md",
      content: `# Collaboration Model

${architectureData.collaborationModel.description}

## Flow

${architectureData.collaborationModel.flow.map((s) => `${s.step}. **${s.actor}** → ${s.action}`).join("\n")}

## Approval Triggers

Agents must escalate to the user when:

${architectureData.collaborationModel.approvalTriggers.map((t) => `- ${t}`).join("\n")}
`,
    },
    {
      path: "docs/scalability.md",
      content: `# Scalability Mechanisms

${architectureData.scalabilityMechanism.description}

${architectureData.scalabilityMechanism.mechanisms.map((m) => `## ${m.name}\n\n${m.desc}\n`).join("\n")}
`,
    },
    {
      path: "docs/review-criteria.md",
      content: `# Review Criteria

Checklists used by the **Reviewer** agent.

${Object.entries(reviewCriteria).map(([k, items]) => `## ${k.charAt(0).toUpperCase() + k.slice(1)}\n\n${items.map((i) => `- [ ] ${i}`).join("\n")}\n`).join("\n")}
`,
    },
    {
      path: "docs/versioning.md",
      content: `# Versioning Policy

**Strategy:** ${architectureData.versioning.strategy}
**Format:** \`${architectureData.versioning.format}\`

## Rules

${architectureData.versioning.rules.map((r) => `- ${r}`).join("\n")}

## Changelog Format

${architectureData.versioning.changelogFormat}
`,
    },
    {
      path: "docs/documentation-strategy.md",
      content: `# Documentation Strategy

Each artifact has a clear owner responsible for keeping it up to date.

| Document | Owner | Content |
|----------|-------|---------|
${architectureData.documentationStrategy.docs.map((d) => `| \`${d.doc}\` | ${d.owner} | ${d.content} |`).join("\n")}
`,
    },
    {
      path: "docs/adr/ADR-0001-clean-architecture.md",
      content: `# ADR-0001: Adopt Clean Architecture with Responsibility-Based Agent Split

## Status

Accepted

## Context

We need a long-lived AI Workspace that can grow for years without accumulating structural debt. Splitting agents by language (HTML, CSS, JS) creates artificial silos and duplicated responsibilities.

## Decision

Adopt Clean Architecture principles and split agents by **responsibility**, not by language. Introduce a central **Orchestrator** as the single coordination point.

## Consequences

**Positive**
- Adding a new agent does not require modifying existing agents.
- Clear boundaries reduce cross-agent conflicts.
- Predictable, auditable coordination.

**Negative**
- Higher initial modeling cost.
- Requires strict discipline: no direct agent-to-agent calls.

## Alternatives Considered

- **Language-based agents** (HTML/CSS/JS) — Rejected: causes duplication and blurred ownership.
- **Peer-to-peer coordination** — Rejected: unpredictable, hard to debug.
- **Monolithic agent** — Rejected: violates SRP and doesn't scale.
`,
    },
    {
      path: "docs/README.md",
      content: `# Documentation

Long-form documentation of the AI Workspace platform.

- [Interaction Matrix](./interaction-matrix.md)
- [Collaboration Model](./collaboration-model.md)
- [Scalability Mechanisms](./scalability.md)
- [Review Criteria](./review-criteria.md)
- [Versioning Policy](./versioning.md)
- [Documentation Strategy](./documentation-strategy.md)
- [ADR — Architecture Decision Records](./adr/)
`,
    },
  ];
}

/* ============================================================
   ROOT FILES
   ============================================================ */

export function generateRootFiles(): WorkspaceFile[] {
  return [
    {
      path: "README.md",
      content: `# AI Workspace

> A professional, scalable, tool-agnostic AI agent platform for building modern Astro sites deployed to GitHub Pages.

**Version:** 1.0.0
**Compatible with:** OpenCode · Codex CLI · Claude Code · Cursor

## What is this?

The AI Workspace is a **global configuration** for AI-assisted development, shared across all your repositories under \`~/GIT/\`. It defines:

- **${agents.length} specialized agents** with clear responsibilities
- **${Object.keys(workflows).length} end-to-end workflows** (new project, new component, deploy, refactor, …)
- **Design system** with tokens and component catalog
- **Standards** for folder structure, naming, coding, commits and branches
- **Checklists** for QA, SEO, accessibility and performance
- **Templates** for components, pages, layouts and ADRs

## Installation

Clone this workspace into your global config directory:

\`\`\`bash
# OpenCode
git clone <repo> ~/.config/opencode/AI-Workspace

# Or point your tool of choice to this directory
\`\`\`

Every project under \`~/GIT/\` will automatically inherit these agents and standards.

## Structure

\`\`\`
AI-Workspace/
├── AGENTS.md            # Main manifesto
├── CHANGELOG.md         # Semantic versioning changelog
├── ROADMAP.md           # Future plans
├── CONTRIBUTING.md      # Contribution guide
├── LICENSE              # MIT
├── agents/              # Agent definitions (one file per agent)
├── rules/               # Behavioral rules
├── standards/           # Technical standards
├── workflows/           # End-to-end workflows
├── templates/           # Reusable templates
├── prompts/             # Optimized prompts per agent
├── snippets/            # Copy-paste code snippets
├── design-system/       # Tokens + component catalog
├── examples/            # Reference implementations
└── docs/                # Platform documentation
\`\`\`

## Quick Links

- [\`AGENTS.md\`](./AGENTS.md) — The manifesto
- [\`agents/\`](./agents/) — Agent registry
- [\`workflows/\`](./workflows/) — Workflow catalog
- [\`design-system/\`](./design-system/) — Design tokens & components
- [\`CONTRIBUTING.md\`](./CONTRIBUTING.md) — How to contribute

## License

MIT
`,
    },
    {
      path: "CHANGELOG.md",
      content: `# Changelog

All notable changes to the AI Workspace will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] — Initial Release

### Added

- ${agents.length} agents organized in three tiers (Core, Specialist, Support)
- ${Object.keys(workflows).length} end-to-end workflows
- 6 QA checklists (project, component, deploy, a11y, SEO, performance)
- Design system with tokens and 12 component definitions
- 5 rule categories (general, communication, autonomy, quality, extensibility)
- 5 technical standards (folder structure, naming, coding, commits, branches)
- ADR template and process
- Cross-tool portability (OpenCode, Codex CLI, Claude Code, Cursor)
`,
    },
    {
      path: "ROADMAP.md",
      content: `# Roadmap

## v1.x — Stabilization

- [ ] Reference example projects in \`examples/\`
- [ ] Expanded snippet library
- [ ] Auto-generated component catalog site
- [ ] Rule linting (validate every project against \`standards/\`)

## v2.0 — Multi-framework Support

- [ ] Optional adapters for SvelteKit and Nuxt (keeping Astro as primary)
- [ ] Pluggable deploy targets (Cloudflare Pages, Netlify) in addition to GitHub Pages
- [ ] Formal ADR review board

## v3.0 — Intelligent Orchestration

- [ ] Task planner with dependency graph
- [ ] Parallel agent execution with conflict resolution
- [ ] Automatic ADR suggestion when detecting irreversible decisions
`,
    },
    {
      path: "CONTRIBUTING.md",
      content: `# Contributing to the AI Workspace

Thank you for considering a contribution! This workspace is designed to evolve **without breaking existing repositories**.

## Golden Rules

1. **Never modify existing agents.** Extend, deprecate, or add new ones.
2. **Every change follows SemVer.** Breaking = MAJOR, feature = MINOR, fix = PATCH.
3. **Every change updates the CHANGELOG.**
4. **Breaking changes require an ADR** in \`docs/adr/\`.

## Adding a New Agent

1. Create \`agents/<agent-id>.md\` following the existing template.
2. Add a matching prompt in \`prompts/<agent-id>.md\`.
3. Register interactions in \`docs/interaction-matrix.md\` and \`AGENTS.md\`.
4. Update \`CHANGELOG.md\` under \`### Added\`.

## Adding a New Workflow

1. Create \`workflows/<workflow-id>.md\`.
2. Ensure every step references an existing agent.
3. Add a checklist in \`workflows/checklists/\` if applicable.

## Commit Convention

We follow **Conventional Commits**. See [\`standards/commits.md\`](./standards/commits.md).

## Review Process

Every PR is reviewed by the **Reviewer** and **QA** agents (or their human counterparts) before merge.
`,
    },
    {
      path: "LICENSE",
      content: `MIT License

Copyright (c) 2026 AI Workspace Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,
    },
    {
      path: ".gitignore",
      content: `node_modules/
dist/
.DS_Store
.env
.env.local
.opencode/
.cursor/
`,
    },
  ];
}

/* ============================================================
   AGGREGATOR — the whole workspace
   ============================================================ */

export function generateFullWorkspace(): WorkspaceFile[] {
  return [
    ...generateRootFiles(),
    generateAgentsManifest(),
    generateAgentsIndex(),
    ...agents.map(generateAgentFile),
    ...generateRuleFiles(),
    ...generateStandardFiles(),
    ...generateWorkflowFiles(),
    ...generateChecklistFiles(),
    ...generateTemplateFiles(),
    ...generatePromptFiles(),
    ...generateDesignSystemFiles(),
    ...generateSnippetsAndExamples(),
    ...generateDocsFiles(),
  ];
}

/* ============================================================
   BROWSER HELPERS — download utilities
   ============================================================ */

export function downloadFile(filename: string, content: string, mime = "text/markdown;charset=utf-8") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function downloadWorkspaceZip(): Promise<void> {
  // Dynamic import to keep the bundle lean
  const JSZip = (await import("jszip")).default;
  const zip = new JSZip();
  const root = zip.folder("AI-Workspace")!;

  const files = generateFullWorkspace();
  files.forEach((f) => root.file(f.path, f.content));

  const blob = await root.generateAsync({ type: "blob", compression: "DEFLATE" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "AI-Workspace-v1.0.0.zip";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
