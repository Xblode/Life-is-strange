import { getCurrentWindow } from "@tauri-apps/api/window";
import { isTauri } from "@tauri-apps/api/core";
import { Minus, Square, X } from "lucide-react";

interface WindowControlsProps {
  onError: (message: string) => void;
}

export function WindowControls({ onError }: WindowControlsProps) {
  if (!isTauri()) return null;

  const run = (action: () => Promise<void>, label: string) => {
    void action().catch((error: unknown) => {
      const detail = error instanceof Error ? " " + error.message : "";
      onError("Impossible de " + label + "." + detail);
    });
  };

  return (
    <div className="window-controls" aria-label="Contrôles de fenêtre">
      <button
        className="window-control"
        type="button"
        onClick={() => run(() => getCurrentWindow().minimize(), "minimiser la fenêtre")}
        aria-label="Minimiser la fenêtre"
        title="Minimiser"
      >
        <Minus />
      </button>
      <button
        className="window-control"
        type="button"
        onClick={() => run(() => getCurrentWindow().toggleMaximize(), "agrandir ou restaurer la fenêtre")}
        aria-label="Agrandir ou restaurer la fenêtre"
        title="Agrandir / restaurer"
      >
        <Square />
      </button>
      <button
        className="window-control window-control-close"
        type="button"
        onClick={() => run(() => getCurrentWindow().close(), "fermer la fenêtre")}
        aria-label="Fermer la fenêtre"
        title="Fermer"
      >
        <X />
      </button>
    </div>
  );
}
