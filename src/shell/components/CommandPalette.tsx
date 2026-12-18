import { useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Command, Search } from "lucide-react";

export interface CommandItem {
  id: string;
  label: string;
  description: string;
  group: string;
  icon: LucideIcon;
  run: () => void;
}

interface CommandPaletteProps {
  items: readonly CommandItem[];
  onClose: () => void;
}

export function CommandPalette({ items, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("fr");
    if (!normalized) return items;
    return items.filter((item) =>
      (item.label + " " + item.description + " " + item.group).toLocaleLowerCase("fr").includes(normalized),
    );
  }, [items, query]);

  const runFirst = () => {
    const first = filteredItems[0];
    if (!first) return;
    first.run();
    onClose();
  };

  return (
    <div
      className="command-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="command-dialog" role="dialog" aria-modal="true" aria-label="Palette de commandes">
        <div className="command-search">
          <Search size={18} aria-hidden="true" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") onClose();
              if (event.key === "Enter") runFirst();
            }}
            placeholder="Rechercher une page ou une action…"
            aria-label="Rechercher une commande"
          />
          <kbd>ESC</kbd>
        </div>
        <div className="command-results">
          {filteredItems.length === 0 ? (
            <p className="command-no-results">Aucun résultat.</p>
          ) : (
            filteredItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  className="command-item"
                  key={item.id}
                  type="button"
                  onClick={() => {
                    item.run();
                    onClose();
                  }}
                >
                  <span className="command-item-icon"><Icon size={16} /></span>
                  <span className="command-item-copy">
                    <strong>{item.label}</strong>
                    <small>{item.description}</small>
                  </span>
                  <span className="command-item-group">{item.group}</span>
                </button>
              );
            })
          )}
        </div>
        <div className="command-footer"><Command size={13} /> Navigation rapide <span>Ctrl K</span></div>
      </section>
    </div>
  );
}
