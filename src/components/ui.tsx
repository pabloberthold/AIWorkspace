import { cn } from "@/utils/cn";

interface BadgeProps {
  variant?: "default" | "ai" | "accent" | "success" | "warning" | "danger" | "outline";
  size?: "sm" | "md";
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant = "default", size = "sm", children, className }: BadgeProps) {
  const variantClasses: Record<string, string> = {
    default: "bg-surface-200 text-surface-800",
    ai: "bg-ai-100 text-ai-800",
    accent: "bg-accent-100 text-accent-800",
    success: "bg-success-100 text-success-700",
    warning: "bg-warning-100 text-warning-600",
    danger: "bg-danger-100 text-danger-600",
    outline: "border border-surface-300 text-surface-700 bg-transparent",
  };

  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-2.5 py-1",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-full",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </span>
  );
}

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

export function CodeBlock({ code, language, title }: CodeBlockProps) {
  return (
    <div className="rounded-lg overflow-hidden border border-surface-200 bg-surface-900 my-4">
      {title && (
        <div className="flex items-center gap-2 px-4 py-2 bg-surface-800 border-b border-surface-700">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-danger-500" />
            <div className="w-3 h-3 rounded-full bg-warning-400" />
            <div className="w-3 h-3 rounded-full bg-success-400" />
          </div>
          <span className="text-xs text-surface-300 ml-2">{title}</span>
          {language && <span className="text-xs text-ai-400 ml-auto">{language}</span>}
        </div>
      )}
      <pre className="p-4 overflow-x-auto">
        <code className="text-sm text-surface-100">{code}</code>
      </pre>
    </div>
  );
}

interface CardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  hover?: boolean;
}

export function Card({ title, subtitle, children, className, icon, badge, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-surface-200 bg-white p-5",
        hover && "transition-all duration-200 hover:shadow-lg hover:border-surface-300",
        className
      )}
    >
      {(title || icon || badge) && (
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            {icon && <div className="text-ai-600">{icon}</div>}
            <div>
              {title && <h3 className="font-semibold text-surface-900">{title}</h3>}
              {subtitle && <p className="text-xs text-surface-500 mt-0.5">{subtitle}</p>}
            </div>
          </div>
          {badge}
        </div>
      )}
      <div className="text-surface-600 text-sm">{children}</div>
    </div>
  );
}

interface TabPanelProps {
  tabs: { id: string; label: string; icon?: React.ReactNode }[];
  activeTab: string;
  onChange: (tab: string) => void;
  children: React.ReactNode;
}

export function TabPanel({ tabs, activeTab, onChange, children }: TabPanelProps) {
  return (
    <div>
      <div className="flex gap-1 border-b border-surface-200 mb-6 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
              activeTab === tab.id
                ? "border-ai-600 text-ai-700"
                : "border-transparent text-surface-500 hover:text-surface-700 hover:border-surface-300"
            )}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
      <div className="animate-fade-in">{children}</div>
    </div>
  );
}
