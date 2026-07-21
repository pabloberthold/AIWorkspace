import { useState } from "react";
import { Download, FileDown, Package, Check, Loader2 } from "lucide-react";
import { cn } from "@/utils/cn";
import { downloadFile, downloadWorkspaceZip } from "@/lib/fileGenerator";
import type { WorkspaceFile } from "@/lib/fileGenerator";

interface FileDownloadProps {
  file: WorkspaceFile;
  label?: string;
  variant?: "primary" | "ghost" | "outline";
  size?: "sm" | "md";
  className?: string;
}

export function FileDownloadButton({ file, label, variant = "outline", size = "sm", className }: FileDownloadProps) {
  const [done, setDone] = useState(false);

  const handleClick = () => {
    const filename = file.path.split("/").pop() ?? "download.md";
    downloadFile(filename, file.content);
    setDone(true);
    setTimeout(() => setDone(false), 1500);
  };

  const variants: Record<string, string> = {
    primary: "bg-ai-600 text-white hover:bg-ai-700 border-ai-600",
    ghost: "bg-transparent text-surface-700 hover:bg-surface-100 border-transparent",
    outline: "bg-white text-surface-700 hover:bg-surface-50 hover:text-ai-700 hover:border-ai-300 border-surface-300",
  };

  const sizes: Record<string, string> = {
    sm: "text-xs px-2.5 py-1.5 gap-1.5",
    md: "text-sm px-3.5 py-2 gap-2",
  };

  return (
    <button
      onClick={handleClick}
      title={`Descargar ${file.path}`}
      className={cn(
        "inline-flex items-center rounded-lg border font-medium transition-all",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {done ? (
        <>
          <Check className={cn(size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4")} />
          Descargado
        </>
      ) : (
        <>
          <FileDown className={cn(size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4")} />
          {label ?? file.path.split("/").pop()}
        </>
      )}
    </button>
  );
}

interface MultiFileDownloadProps {
  files: WorkspaceFile[];
  zipName: string;
  rootFolder?: string;
  label?: string;
  className?: string;
}

export function MultiFileDownloadButton({ files, zipName, rootFolder, label, className }: MultiFileDownloadProps) {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  const handleClick = async () => {
    setState("loading");
    try {
      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();
      const root = rootFolder ? zip.folder(rootFolder)! : zip;
      files.forEach((f) => root.file(f.path, f.content));
      const blob = await zip.generateAsync({ type: "blob", compression: "DEFLATE" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = zipName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setState("done");
      setTimeout(() => setState("idle"), 1800);
    } catch {
      setState("idle");
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={state === "loading"}
      className={cn(
        "inline-flex items-center gap-2 rounded-lg text-sm font-medium px-3.5 py-2 transition-all border",
        "bg-white text-surface-700 hover:bg-surface-50 hover:text-ai-700 hover:border-ai-300 border-surface-300",
        "disabled:opacity-60",
        className
      )}
    >
      {state === "loading" && <Loader2 className="w-4 h-4 animate-spin" />}
      {state === "done" && <Check className="w-4 h-4 text-success-600" />}
      {state === "idle" && <Package className="w-4 h-4" />}
      {state === "loading" ? "Preparando…" : state === "done" ? "Descargado" : label ?? `Descargar ${files.length} archivos`}
    </button>
  );
}

interface FullWorkspaceDownloadProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function FullWorkspaceDownloadButton({ size = "md", className }: FullWorkspaceDownloadProps) {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  const handleClick = async () => {
    setState("loading");
    try {
      await downloadWorkspaceZip();
      setState("done");
      setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("idle");
    }
  };

  const sizes: Record<string, string> = {
    sm: "text-sm px-3 py-1.5 gap-1.5",
    md: "text-sm px-4 py-2 gap-2",
    lg: "text-base px-5 py-2.5 gap-2",
  };

  return (
    <button
      onClick={handleClick}
      disabled={state === "loading"}
      className={cn(
        "inline-flex items-center rounded-lg font-semibold transition-all shadow-sm",
        "bg-gradient-to-r from-ai-600 to-accent-600 text-white hover:shadow-lg hover:from-ai-700 hover:to-accent-700",
        "disabled:opacity-70",
        sizes[size],
        className
      )}
    >
      {state === "loading" && <Loader2 className={cn(size === "lg" ? "w-5 h-5" : "w-4 h-4", "animate-spin")} />}
      {state === "done" && <Check className={cn(size === "lg" ? "w-5 h-5" : "w-4 h-4")} />}
      {state === "idle" && <Download className={cn(size === "lg" ? "w-5 h-5" : "w-4 h-4")} />}
      {state === "loading"
        ? "Generando ZIP…"
        : state === "done"
        ? "¡Descargado!"
        : "Descargar Workspace completo (.zip)"}
    </button>
  );
}
